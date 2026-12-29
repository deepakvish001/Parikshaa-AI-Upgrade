**`server.js` me do routes likho**: ek page jo fail hue job cards dikhaye, aur ek button jo unme se ek ko dobara bheje.

Har raat workshops ke job cards billing system ko jaate hain, aur kuch mana ho jaate hain. Front office ki Ritu unhe khud dobara bhejna chahti hai, bina tumhe call kiye.

`cards.js` cards rakhta hai. `billing.js` ek card bhejta hai aur har code ki salah deta hai.

**`GET /failed`**: ek table, `tbody` me har `failed` `state` wale card ki ek row, `allCards()` ke kram me. Cells: card, car, customer, uske `reason` ki salah, uske `tries`, aur button `Retry JC-104`. Koi nahi: table nahi, aur `Nothing is waiting.`

**`POST /failed/:id/retry`** sirf is ek card ko bhejta hai.

- Chala gaya: `state` `sent`, `reason` `null`, aur `bill` wo number jo billing ne diya.
- Mana hua: `failed` hi rehta hai, naya code uska `reason` ban jaata hai.
- Dono me `tries` 1 badhta hai; jawab `303`, `/failed?last=JC-104` par.
- **Ek card ka bill kabhi do baar nahi banta.** Ek hi pal ke do click use ek baar bhejte hain aur ek try ginte hain. `sent` card dobara nahi jaata. Jawab phir bhi `303` hai.
- Aisa card nahi: `404`.

**`?last=JC-104` ke saath** `role="status"` wala element card ka abhi ka haal batata hai:

- `JC-104 has gone. The bill is B-104.`
- `JC-104 did not go.` aur phir salah, jaise `JC-107 did not go. The GST number is missing. Add it to the customer, then send again.`

Anjaan `last` par koi message nahi. `page.js` `page(title, body)` aur `esc(text)` deta hai. Server `process.env.PORT` par sunta hai; `express` use kar sakte ho.
