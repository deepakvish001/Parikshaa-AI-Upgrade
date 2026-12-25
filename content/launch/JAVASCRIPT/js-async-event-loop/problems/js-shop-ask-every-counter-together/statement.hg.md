Ek dukaan `n` items ka bill banati hai. Har item ka price ek alag counter par hai, aur har counter jawab dene mein apna time leta hai.

**`async function fetchBill(items, askPrice)` likho.** `items` ek array hai `{ name, qty }` ka. `askPrice(name)` ek piece ke price ka promise deta hai.

- Pehle **saare** prices poochho; agla sawaal poochne se pehle ek jawab ka wait mat karo.
- Line totals (`price * qty`) ka array `items` ke order mein return karo, jawab chahe kisi bhi order mein aayein.
- Khali `items` ke liye khali array return karo.

Function ke aas paas ka program likha hua hai. `askPrice` call hote hi wo `ask name` print karta hai, jawab aane par `got name`, aur phir bill.
