Front office 10% tak chhoot de sakta hai. Usse upar bill ruk jaata hai, jab tak manager haan na kahe; abhi tak phone par, aur baad me kisi ko pata nahi ki kisne kaha. Pichle hafte do managers ne ek hi bill ko haan kaha aur customer ko bill do baar mila. Ek aur manager ne 15% ko haan kaha tha, jo use bataya gaya, aur bill 40% ke saath gaya.

`people.js` jaanta hai kaun logged in hai (`req.person`, `id`, `name`, `role` ke saath), `bills.js` bills rakhta hai, `billing.js` ek bill bhejta hai. **`server.js` me teen routes likho, sirf managers ke liye**: koi logged in nahi to `401`, koi aur role to `403`.

**`GET /held`**: ek table, jiske `tbody` me har us bill ki ek row jiska `state` `held` hai, `allBills()` ke kram me. Cells: bill, customer, `rupees(paise)`, discount `15%` jaisa, maangne wale ka naam, aur faisla:

- button `Approve B-31`, jiska form page par dikhne wala `discount` bhi bhejta hai, aur field `Reason, B-31` (`reason`) button `Reject B-31` ke saath;
- jo bill isi manager ne maanga ho: sirf words `You asked for this yourself.`

Koi held na ho to: table nahi, aur `Nothing is waiting.`

**`POST /held/B-31/approve`** bill ko billing me bhejta hai. Phir `state` `approved`, `decidedBy` manager ki id: `303`, `/held` par. **`POST /held/B-31/reject`** kuch nahi bhejta: `rejected`, `decidedBy`, aur `reason` dono sire ke space hatakar: `303`, `/held` par.

| Mana, aur kuch nahi badalta | |
|---|---|
| Aisa bill nahi | `404` |
| Isi manager ne maanga tha | `403` |
| Faisla ho chuka, ya **doosra manager isi pal faisla kar raha hai** | `409`, page batata hai kaun |
| Discount ab wo nahi jo dekha tha (approve) | `409` |
| Reason nahi (reject) | `400` |
| Billing band hai | `502`; bill pehle jaisa `held` hai aur baad me approve ho sakta hai |

`/as/farhan` aur `/as/sushma` tumhe manager banakar baithate hain, `/as/leena` front office. `page.js` `page(title, body)` aur `esc(text)` deta hai. Server `process.env.PORT` par sunta hai; `express` use kar sakte ho.
