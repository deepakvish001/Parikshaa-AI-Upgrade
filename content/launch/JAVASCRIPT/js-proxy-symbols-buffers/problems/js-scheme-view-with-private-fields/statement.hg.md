**`counterView(scheme)` likho.** Ye `scheme` ka view return karta hai. `_` se shuru hone wala naam private hai:

- use padhne par `undefined` milta hai, aur `in` `false` kehta hai;
- view se use likhna ya delete karna mana hai (operation `false` return karta hai);
- `Reflect.ownKeys(view)` use list nahi karta.

Baaki har naam bilkul plain object jaisa chalta hai, **view se inherit karne wali passbook ke liye bhi** (`Object.create(view)` se bani). Scheme mein ek getter `interest` hai (`principal` aur `rate` se) aur ek setter `deposit` (`principal` mein jodta hai). Passbook se use karne par unhe usi passbook ki values par chalna chahiye, aur passbook se write scheme ko nahi badalna chahiye.
