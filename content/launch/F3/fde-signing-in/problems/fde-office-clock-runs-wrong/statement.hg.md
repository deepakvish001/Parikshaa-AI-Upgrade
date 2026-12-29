Ledger service ka time uske pehle ke jawabon se nikalo, kyunki PC ki apni ghadi galat hai.

Ek branch office signed requests bhejta hai, aur jis request ka time paanch minute se zyada galat ho, service use mana kar deti hai. PC ki ghadi saat minute peeche hai, aur office use badal nahi sakta. Par service ke jawabon mein uska time `Date` header mein hota hai.

**`signing_time(now, replies)` likho.**

- `now`: is pal PC ki ghadi, milliseconds mein.
- `replies`: service ke pehle ke jawab, sabse purana pehle, har ek `{"sent": …, "back": …, "headers": {…}}`: PC ki ghadi milliseconds mein jab call gayi aur jab jawab aaya, aur headers.

Jawab **kaam ka** tabhi hai jab teeno baatein sahi hon:

- Usmein `Date` is form mein hai: `Tue, 29 Dec 2026 03:30:05 GMT`. Raaste ke kuch server kuch aur likh dete hain, jaise `0`.
- Usmein `Age` header nahi hai. Ho to jawab raaste ke kisi store se aaya, aur uska `Date` purana hai.
- `back` `sent` se chhota nahi hai. Agar hai, to call ke beech kisi ne PC ki ghadi badal di.

Phir:

1. Sirf **paanch sabse naye kaam ke** jawab dekho: unse purane walon ke baad ghadi badli ja chuki ho sakti hai.
2. Inmein se sabse chhote `back - sent` wala lo; kai hon to unmein sabse naya.
3. Uska `Date` call ke beech ka service ka time hai, jab PC `(sent + back) // 2` dikha raha tha. Tab dono ghadiyon mein jo farak tha, wahi abhi bhi hai.
4. Koi jawab kaam ka nahi, to PC ki ghadi par bharosa karo.

**Is pal service ka time return karo, poore seconds mein, neeche round karke.**
