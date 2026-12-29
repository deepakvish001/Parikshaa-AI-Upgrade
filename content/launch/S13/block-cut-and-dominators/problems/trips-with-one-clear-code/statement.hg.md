**Batao kitni clear jodiyan hain, aur saari clear jodiyon ke codes ka sum.** Jodi `x, y` aur jodi `y, x` ek hi jodi hai aur ek baar ginti hai.

- `n` crossings aur `m` two-way roads hain. Har crossing se har doosri crossing tak pahunch sakte hain.
- Har road par ek number `c` hai.
- Trip code `0` se shuru hoti hai. Jis road par wo jaati hai, us road ke `c` se code `code XOR c` ho jaata hai.
- Ek trip me kisi crossing par do baar nahi jaate.
- Do alag crossings `x` aur `y` ki jodi **clear** hai agar `x` se `y` ki har possible trip same code par khatam ho. Yahi code us jodi ka code hai.

Function `clearTrips(n, links, c)` likho (Python aur C me: `clear_trips`) jo dono numbers lautaye.
