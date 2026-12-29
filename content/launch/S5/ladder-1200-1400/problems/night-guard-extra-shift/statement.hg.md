Ek raat me minute `0` se `T − 1` tak hain. `n` guard shifts pehle se book hain: shift `i` minutes `a[i], a[i] + 1, ..., b[i] − 1` cover karti hai. Shifts overlap kar sakti hain, aur minute covered hai agar kam se kam ek guard wahan ho.

Tum theek `D` lagaatar minute ke liye **ek aur guard** rakh sakte ho. Wo kisi poore minute `x` par shuru karta hai, `0 ≤ x ≤ T − D`, aur `x` se `x + D − 1` tak cover karta hai.

**Extra guard rakhne ke baad `0` se `T − 1` tak zyada se zyada kitne minute cover ho sakte hain, wo print karo.**

`mergeShifts(shifts)` aur `bestCover(shifts, T, D)` functions likho (Python me: `merge_shifts`, `best_cover`; C me: `best_cover`). Raat `10^9` minute lambi ho sakti hai, isliye har start minute try karna bahut slow hai. `4 · 10^4` shifts ho sakti hain, isliye har candidate start ke liye saari shifts dobara merge karna bhi bahut slow hai.
