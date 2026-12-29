**`n` minute ki aisi walk banao jiski mehnat theek `s` ho, ya batao ki koi nahi hai.** `q` patients hain.

- Walk step `0` se shuru hoti hai.
- Har minute **ek step upar (`U`) ya ek step neeche (`D`)**.
- Step `0` se neeche kabhi nahi, aur minute `n` ke baad wapas step `0` par.
- **Mehnat** har minute ke ant ke step numbers ka sum hai. `UUDD` me steps 1, 2, 1, 0 hain aur mehnat 4 hai.

Function `stairWalk(n, s)` likho (Python aur C me: `stair_walk`) jo walk ko `U` aur `D` ki string me, ya `NO`, lautaye. C me use diye hue array me likho.
