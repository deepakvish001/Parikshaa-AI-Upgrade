**`server.js` me teen routes likho** jahan manager un bills ko approve ya reject kare jo bade discount ki wajah se ruke hain.

Ab tak managers phone par haan kehte the. Do managers ne ek hi bill approve kiya, aur customer ko wo do baar mila. Ek aur ne 15% approve kiya, aur bill 40% ke saath gaya.

`people.js` `req.person` (`id`, `name`, `role`) deta hai, `bills.js` bills rakhta hai, `billing.js` ek bill bhejta hai. Koi logged in nahi: `401`. Manager nahi: `403`.

**`GET /held`**: ek table, `tbody` me har `held` `state` wale bill ki ek row, `allBills()` ke kram me. Cells: bill, customer, `rupees(paise)`, discount `15%` jaisa, maangne wale ka naam, aur faisla:

- button `Approve B-31`, jiska form dikhne wala `discount` bhi bhejta hai, aur field `Reason, B-31` (`reason`) button `Reject B-31` ke saath;
- jo bill isi manager ne maanga ho: sirf `You asked for this yourself.`

Koi held na ho to: table nahi, aur `Nothing is waiting.`

**`POST /held/B-31/approve`** bill ko billing me bhejta hai. Phir `state` `approved` aur `decidedBy` manager ki id hai.

**`POST /held/B-31/reject`** kuch nahi bhejta. Wo `state` `rejected`, `decidedBy` aur trim kiya hua `reason` rakhta hai. Dono ka jawab `303`, `/held` par.

| Mana, aur kuch nahi badalta | |
|---|---|
| Aisa bill nahi | `404` |
| Isi manager ne maanga tha | `403` |
| Faisla ho chuka, ya **doosra manager isi pal faisla kar raha hai** | `409`, page batata hai kaun |
| Approve: discount ab wo nahi jo dekha tha | `409` |
| Reject: reason nahi | `400` |
| Billing band hai | `502`; bill `held` hi rehta hai aur baad me approve ho sakta hai |

`/as/farhan` aur `/as/sushma` manager ka login hai, `/as/leena` front office ka. `page.js` `page(title, body)` aur `esc(text)` deta hai. Server `process.env.PORT` par sunta hai; `express` use kar sakte ho.
