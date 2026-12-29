**`DeskAdapter` aur `RefillClerk` classes likho**, taaki purane programs apna chauda interface rakhein, naye programs chhote interface lein, aur dono ko wahi saamaan dikhe.

Purane interface `OldDesk` mein paanch methods hain, aur bahut se purane programs use call karte hain. Aaj `DeskAdapter` ke paas apni alag bahi hai, isliye naye roles se aaya saamaan use nahi dikhta.

Naye chhote interface diye hue hain, sab mein `n` 1 ya zyada hai:

- `Counter`: `count(item)` return karta hai ki kitne piece hain, anjaan item ke liye `0`.
- `Receiver`: `receive(item, n)` piece andar leta hai. Jagah na ho to `false` return karta hai aur kuch nahi badalta.
- `Issuer`: `issue(item, n)` piece bahar deta hai. `n` se kam hon to `false` return karta hai aur kuch nahi badalta.

`DeskAdapter(counter, receiver, issuer)` ek `OldDesk` hai aur apna saara kaam in teen objects se karta hai:

- `stockOf(item)`: kitne piece hain.
- `addStock(item, n)`: `n` piece andar leta hai aur nayi ginti return karta hai, ya `-1` agar jagah nahi thi.
- `sell(item, n)`: `n` piece bahar deta hai aur return karta hai ki kitne bache, ya `-1` agar kaafi nahi the.
- `exchange(back, out, n)`: customer pehle `out` ke `n` piece leta hai aur phir `back` ke `n` piece deta hai. `true` return karta hai, ya `false` agar `out` kaafi nahi tha; tab kuch nahi badalta. Dono ek hi item ho sakte hain. Piece bahar jaane ke baad utne hi piece ki jagah hamesha hoti hai.
- `clear(item)`: saare piece bahar deta hai aur return karta hai ki wo kitne the.

`RefillClerk(counter, receiver, least)` naya user hai aur use sirf do roles chahiye:

- `refill(item)`: `least` se kam piece hon to theek utne andar leta hai jitne kam hain. Return karta hai ki kitne aaye: `0` agar pehle se kaafi the ya jagah nahi thi.

Teeno objects **teen alag objects ho sakte hain**. Program apne deta hai, aur har ek ke paas sirf apna ek role hai aur wo har safal move likh leta hai. `n` 0 ke saath call karna mana hai.

Python mein methods `stock_of` aur `add_stock` hain.
