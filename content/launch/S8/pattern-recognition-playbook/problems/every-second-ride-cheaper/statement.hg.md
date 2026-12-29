**Stop 1 se stop `n` tak jaane ke liye sabse kam paisa batao.** Agar stop `n` tak pahunch hi na sako, to jawab `-1` hai.

- `n` stops hain (1 se `n`) aur `m` two-way rides. Ride `i` stops `a[i]` aur `b[i]` ko jodti hai aur uska kiraaya `f[i]` hai.
- Trip ki tumhari **2nd, 4th, 6th, ...** ride `f - D` ki padti hai, par 0 se kam kabhi nahi.
- 1st, 3rd, 5th, ... ride ka poora kiraaya `f` lagta hai.
- Ginti tumhari li hui rides ki hai, roads ki nahi, to wahi ride dobara lo to wo nayi ride gini jaati hai.
- Stop dobara aa sakte ho aur ride jitni baar chaaho le sakte ho.

Function `cheapestTrip(n, D, a, b, f)` likho (Python aur C me: `cheapest_trip`) jo ye lautaye.
