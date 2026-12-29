Mithai dukaan ke order, JSON ki ek line, se paise tak sahi receipt banao. Order aisa hota hai: `{"tax":5,"items":[{"name":"peda","price":12.5,"qty":2}]}`. `tax` poora percent hai. `price` me point ke baad zyada se zyada 3 digits hain.

**Function `receipt(text)` likho** jo **receipt ko JSON string bana kar return kare**.

- Line amount `price * qty` hai, 2 decimals tak round, aur aadha **upar** jaata hai (`0.125` banta hai `0.13`).
- Ek hi naam do baar aa sakta hai: uske rounded line amounts jodo.
- `sub` rounded amounts ka jod hai. `tax` hai `sub * tax / 100`, usi tarah round. `total` hai `sub + tax`.
- Receipt me keys hain `count` (saari quantities ka jod, number), `lines` (naam se amount), `sub`, `tax` aur `total`.
- Har paise wali value **theek 2 decimals wali string** hai.
- Saari keys sorted order me hon, `lines` ke andar bhi, aur JSON me koi space na ho.
