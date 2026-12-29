`n` parcel vans `1` se `n` numbered hain; van `i` `w[i]` gram le jaati hai aur uske peechhe van `nxt[i]` hai, ya `0` agar kuch nahi. Tumhe `k` trains ki **pehli van** di hai.

**Har train ke liye vans ki ginti aur parcels ka kul wazan print karo.**

Vans arrays me nodes hain: `w[i]` node `i` ki value, `nxt[i]` uska arrow, `0` matlab null. Arrays par chal sakte ho ya asli nodes bana sakte ho.

`trainTotals(head, w, nxt)` function likho (Python aur C me: `train_totals`) jo `head` se shuru train ki vans ki ginti aur kul wazan lautaaye.

- Koi van do trains me nahi, aur koi train loop nahi karti. Spare vans kisi train ko point kar sakti hain; unse fark nahi.
- Train ek van ki bhi ho sakti hai.
- Van `10^9` gram tak aur train 30000 vans tak, isliye total `2^31 - 1` paar kar sakta hai: 64-bit number use karo (C++ aur C me `long long`, Java me `long`).
- **Vans** gino, couplings nahi: 3 vans me 2 couplings hain, aur jawab 3 hai.
