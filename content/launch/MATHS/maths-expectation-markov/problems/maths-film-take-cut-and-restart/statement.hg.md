**Ek safal take tak ke minutes ki sabse chhoti possible expected (average) value nikalo**, saare fail takes ginkar.

- `n` marks aur `m` raaste hain, har raasta ek mark se **bade** number wale mark tak. Take mark `1` se shuru hota hai aur mark `n` par pahunchne par safal hota hai.
- Mark `v` se aage jaane me `t[v]` minute lagte hain, aur tum un marks me se ek par pahunchte ho jahan `v` se raasta hai, sabka chance barabar.
- Kisi bhi mark par, jagah dekhne ke baad, tum **cut** bol sakte ho: wapas chalne me `r` minute lagte hain aur mark `1` se naya take shuru hota hai.
- `n` ke alawa jis mark se koi raasta nahi nikalta wo kharab hai; wahan cut bolna hi padta hai.

Function `takeMinutes(n, r, t, a, b)` likho (Python aur C me: `take_minutes`), jahan raasta `i` mark `a[i]` se mark `b[i]` jaata hai. Jawab sahi jawab se `10^-6` tak alag ho sakta hai, absolute ya relative.
