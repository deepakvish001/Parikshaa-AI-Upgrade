Us ek sawaal ka jawab do jisse testing lab hamara webhook address jaanchta hai. **`server.js` me `GET /lab/events` poora karo.**

Lab ise pehle event se pehle poochhta hai. Abhi hum web page bhejte hain, isliye uski screen "address not confirmed" kehti hai aur blood banks ko khabar nahi milti.

```
GET /lab/events?word=camp-44-ready&code=kept-in-the-drawer
```

`code` wo text hai jo humne lab ke form me likha. Hamari copy `process.env.LAB_CODE` me hai.

| Sawaal | Status | Jawab |
|---|---|---|
| Sahi `code` aur ek `word` | `200` | sirf word, `text/plain` me |
| Koi aur `code`, ya koi nahi | `403` | `{"error": "Wrong code"}` |
| Sahi `code`, par `word` gayab ya khaali | `400` | `{"error": "No word"}` |

- Upar poora body `camp-44-ready` hai: na quotes, na JSON, na aage-peeche kuch.
- Word har baar naya hota hai. Usme space, `&`, `<` ya Hindi akshar ho sakte hain, jo address me `%20` jaise likhe jaate hain. Asli word bhejo: `word=bag%20118` ka jawab `bag 118` hai.

`POST /lab/events` ko waise hi rehne do. Server `process.env.PORT` par sunta hai.
