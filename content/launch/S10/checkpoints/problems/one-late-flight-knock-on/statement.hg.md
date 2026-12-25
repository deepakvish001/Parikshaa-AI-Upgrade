Ek aircraft din me `n` flights ek ke baad ek udata hai, jinke number udne ke kram me `1` se `n` hain. Flight `j` aur flight `j+1` ke beech zameen par schedule me `b_j` spare minutes hain.

Agar flight `j` `x` minute late hai, to flight `j+1` `max(0, x - b_j)` minute late hoti hai: spare time delay ko kha jaata hai.

Planner `q` alag "agar aisa ho" sawal puchta hai. Har sawal me saari flights time par hain, bas flight `i` `d` minute late ho jaati hai. **Har sawal ke liye batao ki kitni flights late hain (1 minute ya zyada), aur unke late minutes ka total kya hai.** Flight `i` khud bhi gini jaati hai. `i` se pehle wali flights late nahi hain. Ek sawal agle sawal ko nahi badalta.

Function `knockOn(n, buffer, queries)` likho (Python aur C me: `knock_on`) jo har sawal ke liye ye do numbers lautaye.
