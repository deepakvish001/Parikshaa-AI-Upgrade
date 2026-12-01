Lucknow ki ek badi housing colony ki residents' society main gate par night guards rakhti hai. Raat minutes me `0` se `T` tak gini jaati hai. `n` guard shifts pehle se book hain: shift `i` gate ko **minute `a[i]` se minute `b[i]` tak** dhakti hai, yaani minutes `a[i], a[i] + 1, ..., b[i] − 1`. Shifts overlap kar sakti hain, aur ek minute dhaka gina jaata hai agar wahan kam se kam ek guard ho.

Secretary Mishra ji theek `D` lagaatar minutes ke liye **ek aur guard** rakh sakte hain. Extra guard ek poore minute `x` par shuru karta hai jahan `0 ≤ x ≤ T − D`, aur minutes `x` se `x + D − 1` tak dhakta hai.

**Raat ke, `0` se `T − 1` tak ke, sabse zyada kitne minutes extra guard rakhne ke baad dhake ja sakte hain, print karo.**

Functions `mergeShifts(shifts)` aur `bestCover(shifts, T, D)` likho (Python me: `merge_shifts`, `best_cover`; C me: `best_cover`). Raat `10^9` minutes lambi ho sakti hai, isliye har shuruaati minute try karna bahut slow hai, aur `4 · 10^4` shifts ho sakti hain, isliye har candidate shuruaat ke liye saari shifts dobara merge karna bhi bahut slow hai.
