**Pehli `D` shaamon me saari boats ko milaakar kitne lamps diye gaye**, modulo `1000000007` batao.

- Gol harbour me `n` berths hain, number `0` se `n − 1`, har ek me ek boat.
- Har shaam saari boats ek saath chalti hain: **berth `i` wali boat berth `(a · i) mod n` par jaati hai**.
- `a` aur `n` ka 1 ke alawa koi common factor nahi, isliye do boats ko kabhi ek hi berth nahi milti.
- Shaam ki chaal ke baad boat **lucky** hai agar wo usi berth par hai jahan wo pehle din, kisi bhi chaal se pehle, thi. Us shaam ke liye use ek lamp milta hai.

Function `luckyTotal(n, a, D)` likho (Python aur C me: `lucky_total`) jo ye ginti lautaye.
