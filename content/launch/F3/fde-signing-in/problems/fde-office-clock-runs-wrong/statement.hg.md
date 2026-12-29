Lakshmi ki accounting firm ka ek chhota branch office ledger service ko signed requests bhejta hai. Jis request ka time paanch minute se zyada galat ho, service use mana kar deti hai. Office ke PC ki ghadi saat minute peeche hai, aur use sirf head office theek kar sakta hai. Par service ke har jawab mein uska apna time hota hai, `Date` header mein.

**`signing_time(now, replies)` likho.** `now` is pal PC ki ghadi hai, milliseconds mein. `replies` service ke pehle ke jawab hain, sabse purana pehle. Har ek `{"sent": …, "back": …, "headers": {…}}` hai: PC ki ghadi milliseconds mein jab call gayi aur jab jawab aaya, aur headers. Is pal **service** ka time lautao, poore seconds mein, neeche round karke.

Jawab **kaam ka** tabhi hai jab teeno baatein sahi hon:

- Usmein `Date` is form mein hai: `Tue, 29 Dec 2026 03:30:05 GMT`. Raaste ke kuch server wahan aur kuch likh dete hain, jaise `0`; wo kaam ke nahi.
- Usmein `Age` header nahi hai. `Age` ho to jawab raaste ke kisi store se aaya, aur uska `Date` purana hai.
- `back` `sent` se chhota nahi hai. Agar hai, to call ke beech kisi ne PC ki ghadi badal di.

Sirf **paanch sabse naye kaam ke** jawab dekho, kyunki unse purane walon ke baad ghadi badli ja chuki ho sakti hai. In paanch mein se wo lo jiska raasta sabse chhota tha, yaani sabse chhota `back - sent`; kai hon to unmein sabse naya. Uske `Date` ko call ke beech ka service ka time maano, jab PC `(sent + back) // 2` dikha raha tha. Us pal dono ghadiyon mein jo farak tha, wahi abhi bhi hai.

Agar koi jawab kaam ka nahi, to PC ki ghadi par bharosa karo.
