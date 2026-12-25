Mess manager ke paas saare bills ka ek object hai aur use JSON bana kar bhejna hai. Paisa `Money` object mein rakha hai jisme poore `paise` hain. Student ne jo meals liye wo ek `Set` hai.

**Do cheezein likho.**

1. Class `Money` ka method `toJSON()`. Ye string `Rs R.PP` return karta hai: rupaye, ek dot, aur paise ke theek do digits. 405 paise `Rs 4.05` hai.
2. `makeReport(data, hidden)`. Ye `data` ka `JSON.stringify` in rules ke saath, har depth par, return karta hai:
   - jis property ki key set `hidden` mein hai wo chhod di jaati hai;
   - 0 paise wala `Money` chhod diya jaata hai (array ke andar JSON uski jagah `null` likhta hai);
   - `Set` uske items ke array ki tarah likha jaata hai, `sort()` se sorted.

Baaki sab waise hi likha jaata hai jaise `JSON.stringify` likhta hai. Program `data` banata hai aur tumhari string print karta hai.
