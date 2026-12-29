`n` drones points `(x, y, z)` par hain. Ek seedha **taar**, dono taraf anant, `(px, py, pz)` se `(ux, uy, uz)` direction me jaata hai. Saari **deewarein** flat planes hain jinka rukh `(a, b, c)` ek hi hai: deewar un points ka set hai jahan kisi number `d` ke liye `a*x + b*y + c*z = d` hai.

**`q` sawaalon me se har ek ke liye un drones ko gino jinki us deewar (ya taar) se doori zyada se zyada `r` hai.**

- Sawaal `1 d r` number `d` wali deewar ke baare me hai; `2 r` taar ke baare me.
- Doori wahi aam sabse chhoti (perpendicular) doori hai.
- Theek `r` doori wala drone bhi gina jaata hai.

Function `countNear(drones, normal, wire, queries)` likho (Python aur C me: `count_near`) jo har sawaal ki ek ginti lautaye.
