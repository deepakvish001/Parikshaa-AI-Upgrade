**`server.js` me likho ki customer ka kya kisne badla.** Customer badalne wale do routes theek karo, `POST /customers/:id` aur `POST /sync`, aur `GET /customers/:id/history` likho.

Mrs. Kulkarni ka SMS "please bring ₹14,300" ek anjaan ko gaya: tool me unka phone number galat hai. Koi nahi maanta ki usne badla, aur tool bata nahi sakta.

**Har badlaav ek line chhodta hai**, `db.js` ke `changes` me:

```json
{"at": "2026-12-29T10:35:00.000Z", "who": "Leena Pawar", "customer": 71, "field": "phone", "from": "9822041177", "to": "9822041171"}
```

- `name`, `phone` aur `city` me se har us field ki ek line jo baad me **sach me alag** hai. Jo field bheja nahi gaya wo waisa hi rehta hai.
- Values trim kiye hue text ki tarah compare hoti aur rakhi jaati hain; sync kuch phones number ki tarah bhejta hai.
- `who` logged in insaan ka naam hai, `req.person.name`, form kuch bhi kahe. Raat wale sync ke liye: `Workshop sync`.
- `at` `clock.js` ka `now()` hai. Purani lines kabhi nahi badalti.
- Dono routes ka baaki kaam aur jawab waisa hi rehta hai.

**`GET /customers/71/history`**, logged in logon ke liye (warna `401`; aisa customer nahi: `404`): ek table, `tbody` me is customer ki har line ki ek row, aakhir me likhi gayi upar. Ek save apni lines name, phone, city ke kram me likhta hai.

Cells: `when(at)`, who, `Name`, `Phone` ya `City`, pehle, baad me. Khaali value `(empty)` dikhti hai. Abhi koi line nahi: table nahi, aur `Nobody has changed anything yet.`

`/as/leena` tumhe front office ki tarah login karta hai. `page.js` `page(title, body)` aur `esc(text)` deta hai. Server `process.env.PORT` par sunta hai; `express` use kar sakte ho.
