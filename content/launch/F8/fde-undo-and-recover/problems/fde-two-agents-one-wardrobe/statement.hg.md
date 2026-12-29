Rental mein do agents chalte hain. Ek deliveries plan karta hai, ek pickups, aur dono unhi orders ko chhute hain. Friday ko delivery agent ne order `R-88` liya aur apne model se poocha. Model ko nau minute lage. Tab tak pickup agent order le chuka tha aur almari ko Monday par kar chuka tha. Phir delivery agent jaaga aur apna purana plan naye ke upar likh diya.

**Class `Claims` likho.** Agent ko order par likhne se pehle use claim karna hota hai. Saare time poore minute hain aur kabhi peeche nahi jaate.

- `Claims(lasts)`: ek claim `lasts` minute chalta hai.
- `take(order, agent, now)`: order maangta hai.
  - Kisi ke paas is par chalta hua claim nahi hai: `agent` ko naya claim milta hai. Uska **number** return karo: is order par diye gaye sabse pehle claim ke liye `1`, phir `2`, `3` aur aage.
  - Chalta hua claim khud `agent` ke paas hai: wahi number return karo.
  - Kisi doosre agent ke paas hai: `None` return karo.
  - Jise number mila, order uske paas `now + lasts` tak hai. Theek us minute par claim khatam ho chuka hota hai.
- `save(order, number, now)`: kya is number wala agent likh sakta hai? `True` tabhi return karo jab `number` is order par diya gaya **sabse naya** number ho aur wapas na kiya gaya ho. Der bhi ho sakti hai: jab tak kisi aur ne order nahi liya, koi nuksaan nahi. `True` ke baad claim phir se `now + lasts` tak chalta hai.
- `leave(order, number)`: order wapas karta hai, aur claim turant khatam hai. Agar `number` sabse naya nahi hai, to kuch nahi hota.
