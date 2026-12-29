Har raat workshops ke job cards billing system ko jaate hain, aur kuch mana ho jaate hain. Subah Bhopal ke front office se Ritu tumhe call karti hai, aur tum unhe haath se dobara bhejte ho. Wo ye khud karna chahti hai, bina call ke.

**`server.js` me do routes likho.** `cards.js` cards rakhta hai, `billing.js` ek card bhejta hai aur har code ki salah jaanta hai.

**`GET /failed`**: ek table, jiske `tbody` me har us card ki ek row hai jiska `state` `failed` hai, `allCards()` ke kram me. Cells: card, car, customer, uske `reason` ki salah, uske `tries`, aur button `Retry JC-104`. Koi na ho to: table nahi, aur words `Nothing is waiting.`

**`POST /failed/:id/retry`** sirf is ek card ko bhejta hai.

- Chala gaya: `state` `sent`, `reason` `null`, aur `bill` wo number jo billing ne diya.
- Mana hua: `failed` hi rehta hai, naya code uska `reason` ban jaata hai.
- Dono me `tries` 1 badhta hai, aur jawab `303` hai, `/failed?last=JC-104` par.
- **Ek card ka bill kabhi do baar nahi banta.** Ek hi pal ke do click use ek baar bhejte hain aur ek try ginte hain. Jo card pehle se `sent` hai wo dobara nahi jaata. Dono me jawab phir bhi `303` hai.
- Aisa card nahi: `404`.

**`?last=JC-104` ke saath** `role="status"` wala element batata hai ki wo card abhi kis haal me hai:

- `JC-104 has gone. The bill is B-104.`
- `JC-104 did not go.` aur phir salah, jaise `JC-107 did not go. The GST number is missing. Add it to the customer, then send again.`

Anjaan `last` par koi message nahi. `page.js` `page(title, body)` aur `esc(text)` deta hai. Server `process.env.PORT` par sunta hai; `express` use kar sakte ho.
