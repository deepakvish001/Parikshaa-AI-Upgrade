Ek sheher me `n` crossings aur `m` two-way roads hain. Har crossing se har doosri crossing tak pahunch sakte hain. Har road par ek camera hai jiska number `c` hai.

Car trip code `0` se shuru karti hai. Jis road par wo jaati hai, us road ke `c` se uska code `code XOR c` ho jaata hai. Ek trip me car kisi crossing par do baar nahi jaati.

Do alag crossings `x` aur `y` ki jodi **clear** hai agar `x` se `y` ki har possible trip same code par khatam ho. Yahi code us jodi ka code hai.

**Batao kitni clear jodiyan hain, aur saari clear jodiyon ke codes ka sum.** Jodi `x, y` aur jodi `y, x` ek hi jodi hai aur ek baar ginti hai.

Function `clearTrips(n, links, c)` likho (Python aur C me: `clear_trips`) jo dono numbers lautaye.
