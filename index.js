require('dotenv').config()

const express = require('express')
const app = express()

const port = 4000

const githubData  = {
"login": "subham-prasad",
"id": 68709992,
"node_id": "MDQ6VXNlcjY4NzA5OTky",
"avatar_url": "https://avatars.githubusercontent.com/u/68709992?v=4",
"gravatar_id": "",
"url": "https://api.github.com/users/subham-prasad",
"html_url": "https://github.com/subham-prasad",
"followers_url": "https://api.github.com/users/subham-prasad/followers",
"following_url": "https://api.github.com/users/subham-prasad/following{/other_user}",
"gists_url": "https://api.github.com/users/subham-prasad/gists{/gist_id}",
"starred_url": "https://api.github.com/users/subham-prasad/starred{/owner}{/repo}",
"subscriptions_url": "https://api.github.com/users/subham-prasad/subscriptions",
"organizations_url": "https://api.github.com/users/subham-prasad/orgs",
"repos_url": "https://api.github.com/users/subham-prasad/repos",
"events_url": "https://api.github.com/users/subham-prasad/events{/privacy}",
"received_events_url": "https://api.github.com/users/subham-prasad/received_events",
"type": "User",
"user_view_type": "public",
"site_admin": false,
"name": "Subham Prasad",
"company": null,
"blog": "subhamprasad.in",
"location": null,
"email": null,
"hireable": null,
"bio": null,
"twitter_username": null,
"public_repos": 30,
"public_gists": 0,
"followers": 2,
"following": 2,
"created_at": "2020-07-23T19:22:41Z",
"updated_at": "2025-08-04T17:22:32Z"
}

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
  res.send('Weclome subo26')
})

app.get('/login', (req, res) => {
  res.send('Weclome logger')
})


app.get('/github', (req, res) => {
  res.json(githubData)
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
