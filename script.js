const chart = document.getElementById('myChart').getContext('2d'); 
//tells browser to draw in 2d

// make chart accessible inside onClick
let interactiveChart;

//request json file
//convers and pass the json into chart creation mode
fetch('data.json')
  .then(response => response.json())
  .then(data => {

    //create the chart 
    interactiveChart = new Chart(chart, {
      type: 'bar', //bar chart 
      data: data, //uses the JSON
      options: {
        responsive: true,
        plugins: {
          title: { //chart tittle
            display: true,
            text: 'Forest loss in natural forest in New York, United States'
          },
          legend: { //display dataset name 
            display: true,
          },
          tooltip: {
            // this controls the text when you hover
            callbacks: {
              label: function (context) {
                const value = context.raw; 
                return context.dataset.label + ': ' + value + 'k';
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            // this controls the y-axis numbers
            ticks: {
              callback: function (value) {
                return value + 'k'; //addded + k which is the unit 
              }
            }
          }
        },
        // this controls what happens when you CLICK a bar
        onClick: (e, elements) => {
          if (!elements.length) return; // clicked empty space

          const index = elements[0].index;
          const dataset = interactiveChart.data.datasets[0];

          const label = dataset.label; //if index = 2 it will get the JSON with the right lable, value, and year 
          const value = dataset.data[index];
          const year = interactiveChart.data.labels[index];

          //updateting the webpage text below the graph
          document.getElementById('infoPanel').innerHTML =
            `${value}kha tree cover loss in New York in the year ${year} (${label})`;

          console.log('test');
        }
      }
    });

    //If data.json is missing or wrong it would log the error
  })
  .catch(err => {
    console.error('Error loading data.json:', err);
  });
