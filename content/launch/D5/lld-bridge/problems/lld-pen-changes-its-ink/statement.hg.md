**`Pen` class aur do inks, `BottleInk` aur `GelInk`, likho**, taaki pen page ke beech mein apni ink badal sake.

`Ink` interface diya hua hai:

- `flow(wanted)`: zyada se zyada `wanted` letters ki ink deta hai aur batata hai ki kitne letters ki di.
- `colour()`: rang ek word mein deta hai.

Dono inks `amount` letters ki ink se shuru hoti hain, aur use kharch karti hain:

- `BottleInk(colour, amount)` jitna bacha hai utna deti hai, zyada se zyada `wanted`.
- `GelInk(colour, amount)` poora `wanted` deti hai, ya usse kam bacha ho to `0` deti hai aur jo bacha hai wo rakhti hai.

`Pen(ink)` khaali page se shuru hota hai:

- `write(word)` `flow` ko **ek baar** call karta hai, `word` ki lambai ke saath. Ink ne jitne letters ki di, word ke shuru se utne letters likhta hai, aur wahi number deta hai. Agar wo `0` se upar hai, to pen uske baad `colour()` poochta hai aur apne page par ek tukda `colour:letters` rakhta hai. `0` ho to kuch nahi rakhta.
- `change(ink)` doosri ink daalta hai aur pehle wali ink lautata hai, wahi object. Page waisa hi rehta hai.
- `page()` tukdon ki list deta hai, likhne ke kram mein. Program is list mein kuch jod sakta hai; pen ka page usse nahi badalna chahiye.
- `used()` batata hai ki is pen ne apni saari inks se kitne letters likhe.

Do pens ek hi ink object rakh sakte hain: tab dono wahi ink kharch karte hain. Jo ink baad mein wapas aati hai, usme utna hi hai jitna bacha tha.

Program ke paas apni ek ink hai, `MagicInk`, jiska rang har `flow` par badalta hai.
