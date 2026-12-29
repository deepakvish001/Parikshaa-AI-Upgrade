**Har atom `v` ke liye uski line ke alag patterns gino.** Atoms `1` se `n` hain; atom `1` seed hai, aur har doosra `v`, `parent[v] < v` par ugta hai. Ek par kai ug sakte hain. Atom `v` ka lowercase letter `type[v]`.

`v` ki **line** seed se `v` tak (dono shaamil) ke types ki string hai. **Pattern** usme lagaataar letters wali non-empty string; alag jagah ki barabar strings ek hi pattern.

Ek atom ke do children ka type same ho sakta hai; tab unki lines barabar strings hain.

`lineVarieties(n, parent, type)` likho (Python aur C me: `line_varieties`) jo kram me `n` counts lautaye.
