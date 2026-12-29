**Batao phone kis time par taiyaar hota hai. Kuch services kabhi shuru na hon to batao kitni.**

- `n` services hain. Service `i` ko shuru hone me `t[i]` ms lagte hain.
- `m` rules `a b` hain: service `b` tabhi shuru ho sakti hai jab service `a` **khatam ho chuki** ho.
- Ek saath kitni bhi services shuru ho sakti hain. Service usi pal shuru hoti hai jab wo saari services khatam ho jaayein jinka use intezaar hai.
- Phone tab taiyaar hai jab saari services khatam ho jaayein.
- Kuch rules ek gola bana sakte hain. Tab wo services, aur unka intezaar karne wali har service, **kabhi shuru nahi hoti**.

Function `bootTime(n, t, before, after)` likho (Python aur C me: `boot_time`). Sab shuru hon to wo `(time, 0)` lautata hai, warna `(-1, stuck)`.
