Ek film set par `n` chhote drones hawa me ruke hue hain. Drone `i` point `(x, y, z)` par hai. Ek lamba seedha **taar** point `(px, py, pz)` se guzarta hai aur direction `(ux, uy, uz)` me jaata hai. Wo kisi bhi taraf khatam nahi hota. Crew jitni bhi **deewarein** khadi kar sakta hai wo sab flat planes hain jinka rukh `(a, b, c)` ek hi hai: ek deewar un points ka set hai jahan kisi number `d` ke liye `a*x + b*y + c*z = d` hai.

Kisi point se deewar ya taar ki doori wahi aam sabse chhoti (perpendicular) doori hai.

Tumhe `q` sawaal milte hain. Sawaal `1 d r` number `d` wali deewar ke baare me hai. Sawaal `2 r` taar ke baare me hai. **Har sawaal ke liye un drones ko gino jinki us deewar (ya taar) se doori zyada se zyada `r` hai.** Theek `r` doori wala drone bhi gina jaata hai.

Function `countNear(drones, normal, wire, queries)` likho (Python aur C me: `count_near`) jo har sawaal ki ek ginti lautaye.
