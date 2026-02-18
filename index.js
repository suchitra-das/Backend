require('dotenv').config()
const express = require('express')
const app = express()
const port = process.env.PORT || 3000

app.get('/', (req, res) => {
  res.send('Hiii Tarun')
})


app.get('/about', (req, res) => {
  res.send('This is About Page')
})


app.get('/contact', (req, res) => {
  res.send('Contact us at: contact@email.com')
})

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`)
})
