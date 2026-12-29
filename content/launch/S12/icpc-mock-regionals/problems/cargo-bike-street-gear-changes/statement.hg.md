**Junction `1` se junction `n` tak pahunchne ka sabse kam total time batao, yani chalana aur gear badalna milakar.** Agar wahan pahuncha hi nahi ja sakta, to jawab `-1` hai.

- `n` junctions aur `m` two-way sadkein hain.
- Sadak `j` `u_j` aur `v_j` ko jodti hai. Use gear `g_j` me hi chalana padta hai, aur usme `t_j` seconds lagte hain.
- Gear `a` se gear `b` me badalne me `|a - b|` seconds lagte hain.
- Shuru karne se pehle koi bhi gear free me laga sakte ho. Uske baad har badlav me time lagta hai.
- Koi junction ya sadak ek se zyada baar use ho sakti hai.

Function `fastestRide(n, m, u, v, g, t)` likho (Python aur C me: `fastest_ride`) jo ye time lautaye.
