**`Put`, `Take` aur `Transaction` classes likho**, taaki store ke badlavon ka ek group ya to poora ho ya bilkul na ho.

`Store` class di hui hai, jo naamon ke neeche poore numbers rakhti hai: `has(key)`, `get(key)` (key na ho to `0`), `set(key, value)` aur `remove(key)`. `Change` interface bhi diya hua hai:

- `apply(store)` badlav karta hai aur `true` return karta hai, ya kuch nahi badalta aur `false` return karta hai (mana).
- `undo(store)` us badlav ko wapas leta hai jo ho chuka hai.

Tum likhoge:

- `Put(key, value)`: key ko `value` par set karta hai. Kabhi mana nahi hota. Iska undo wahi wapas laata hai jo pehle tha, tab bhi jab key thi hi nahi.
- `Take(key, amount)`: `key` ke neeche ka number `amount` se kam karta hai. Mana hota hai jab key na ho ya usme `amount` se kam ho.
- `Transaction(store)`: state `open` se shuru hota hai.
  - `add(change)`: badlav ko queue mein rakhta hai aur `true` return karta hai. Store ko abhi nahi chhuta.
  - `commit()`: queue ke badlav kram mein karta hai. Sab ho jaayein to state `committed` hoti hai aur `true` return hota hai. Pehli manahi par ruk jaata hai, jo badlav ho chuke hain unhe undo karta hai, aakhri wala pehle, state `failed` karta hai aur `false` return karta hai.
  - `rollback()`: store ko chhue bina queue hata deta hai, state `cancelled` karta hai aur `true` return karta hai.
  - `state()`: state return karta hai.

State `open` na ho to `add`, `commit` aur `rollback` `false` return karte hain aur kuch nahi karte. Jo badlav mana hua, use undo nahi karna hai.

Program ek hi store par kai transactions chalata hai, aur uske paas apna ek badlav hai, `Note`, jo diary mein likhta hai.
