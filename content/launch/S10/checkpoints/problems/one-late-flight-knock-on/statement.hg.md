Har sawaal ke liye batao kitni flights late hoti hain aur unke total late minutes.

- Ek aircraft `n` flights udata hai, `1` se `n` kram me. Flight `j` aur `j+1` ke beech `b_j` spare minutes.
- Flight `j` `x` minute late ho to flight `j+1` `max(0, x - b_j)` minute late.
- `q` alag sawaal: saari flights time par, sirf flight `i` `d` minute late.

**Har ek ke liye late flights (1 minute ya zyada) ki ginti aur total late minutes batao**, flight `i` samet. Usse pehle wali flights late nahi.

Function `knockOn(n, buffer, queries)` likho (Python aur C me: `knock_on`) jo har sawaal ke do numbers lautaye.
