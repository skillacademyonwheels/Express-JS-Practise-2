const express = require('express')
const app = express()
const port = 3000
const path = require('path')

app.use('/static', express.static('static'))

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname,"templates/index.html"))
})

app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname,"templates/about.html"))
})

app.listen(port, () => {
    console.log(`Example app listening on port http://localhost:${port}`)
})
