Pune ke blood banks ka ek network har blood bag ki khabar testing lab ke system se chahta hai. Pehla event bhejne se pehle lab hamara address ek baar khol kar ek sawaal poochhta hai. Hum jawab me web page bhej dete hain, isliye lab ki screen par "address not confirmed" likha hai aur koi event nahi aata.

**`server.js` me `GET /lab/events` poora karo.** Lab aise poochhta hai:

```
GET /lab/events?word=camp-44-ready&code=kept-in-the-drawer
```

`code` wo text hai jo humne lab ke form me likha tha. Hamari copy `process.env.LAB_CODE` me hai.

| Sawaal | Status | Jawab |
|---|---|---|
| Sahi `code` aur ek `word` | `200` | sirf word, `text/plain` me |
| Koi aur `code`, ya koi bhi nahi | `403` | `{"error": "Wrong code"}` |
| Sahi `code`, par `word` nahi hai ya khaali hai | `400` | `{"error": "No word"}` |

- Upar wale sawaal ka poora body `camp-44-ready` hai: na quotes, na JSON, na aage-peeche kuch.
- Lab har baar naya word chunta hai. Usme space, `&`, `<` ya Hindi akshar ho sakte hain, jo address me `%20` jaise likhe jaate hain. Asli word wapas bhejo: `word=bag%20118` ka jawab `bag 118` hai.

`POST /lab/events` taiyaar hai; use waise hi rehne do. Server `process.env.PORT` par sunta hai.
