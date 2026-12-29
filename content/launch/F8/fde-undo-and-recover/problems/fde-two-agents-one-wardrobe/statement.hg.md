Orders par claims banao, taaki dheema agent apna purana plan naye plan ke upar na likh sake.

Ek rental ke delivery agent ne order `R-88` liya aur nau minute socha. Is beech pickup agent ne use le liya aur almari Monday par kar di. Phir pehle agent ne apna purana plan naye ke upar likh diya.

**Class `Claims` likho.** Saare time poore minute hain aur kabhi peeche nahi jaate.

- `Claims(lasts)`: ek claim `lasts` minute chalta hai.
- `take(order, agent, now)`: order maangta hai.
  - Kisi ke paas is par chalta hua claim nahi hai: `agent` ko naya claim milta hai. **Uska number return karo**: is order par diye gaye sabse pehle claim ke liye `1`, phir `2`, `3` aur aage.
  - Chalta hua claim khud `agent` ke paas hai: wahi number **return karo**.
  - Kisi doosre agent ke paas hai: `None` **return karo**.
  - Jise number mila, order uske paas `now + lasts` tak hai. Theek us minute par claim khatam ho chuka hota hai.
- `save(order, number, now)`: `True` tabhi **return karo** jab `number` is order par diya gaya **sabse naya** number ho aur wapas na kiya gaya ho. Der bhi ho sakti hai, jab tak kisi aur ne order nahi liya. `True` ke baad claim phir se `now + lasts` tak chalta hai.
- `leave(order, number)`: order wapas karta hai, aur claim turant khatam hai. Agar `number` sabse naya nahi hai, to kuch nahi hota.
