"Your car is ready, please bring ₹14,300." Mrs. Kulkarni ka SMS ek anjaan ko chala gaya, kyonki tool me unka phone number galat hai. Leena kehti hai usne nahi badla, Omkar kehta hai usne nahi badla, aur tool kuch nahi kehta.

Customers ke pages bane hue hain. **`server.js` me wo do raaste theek karo jinse customer badalta hai, `POST /customers/:id` aur `POST /sync`, aur `GET /customers/:id/history` likho.**

**Har badlaav ek line chhodta hai**, `db.js` ke `changes` me:

```json
{"at": "2026-12-29T10:35:00.000Z", "who": "Leena Pawar", "customer": 71, "field": "phone", "from": "9822041177", "to": "9822041171"}
```

- `name`, `phone` aur `city` me se har us field ki ek line jo baad me **sach me alag** hai. Values text ki tarah, dono sire ke space hatakar, compare hoti aur rakhi jaati hain; sync kuch phones number ki tarah bhejta hai. Jo field bheja nahi gaya wo waisa hi rehta hai.
- `who` us insaan ka naam hai jo logged in hai, `req.person.name`, form kuch bhi kahe. Raat wale sync ke liye ye `Workshop sync` hai.
- `at` `clock.js` ka `now()` hai. Purani lines kabhi nahi badalti.
- Baaki jo kuch ye do routes karte aur jawab dete hain wo waisa hi rehta hai.

**`GET /customers/71/history`**, logged in logon ke liye (warna `401`; aisa customer nahi: `404`): ek table, jiske `tbody` me is customer ki har line ki ek row hai, sabse nayi upar. Ek save me kai fields badlein to unki lines name, phone, city ke kram me likhi jaati hain, aur yahan bhi jo aakhir me likhi gayi wo upar hai.

Cells: `when(at)`, who, `Name`, `Phone` ya `City`, pehle, baad me. Khaali value `(empty)` dikhti hai. Abhi koi line nahi: table nahi, aur `Nobody has changed anything yet.`

`/as/leena` tumhe front office par baitha deta hai. `page.js` `page(title, body)` aur `esc(text)` deta hai. Server `process.env.PORT` par sunta hai; `express` use kar sakte ho.
