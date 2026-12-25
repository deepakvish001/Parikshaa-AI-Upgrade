Ek bank ki `n` branches `n - 1` roads se judi hain, isliye kisi bhi do branches ke beech theek ek raasta hai. Ek cash courier ko har road ka paison par asar `w` pata hai. `w` positive ho to us road par chalne par use `w` rupaye **milte** hain. `w` negative ho to use `-w` rupaye **dene** padte hain. Dono directions me asar same hai.

Ek **trip** branch `a` se haath me theek `K` rupaye lekar shuru hoti hai aur raaste se ek alag branch `b` tak jaati hai. Trip **possible** hai agar haath ka paisa kabhi negative na ho: har road ke baad wo kam se kam `0` rahe.

**Ordered pairs `(a, b)`, `a ≠ b`, gino jinki trip possible hai.**

Function `countTrips(n, K, u, v, w)` likho (Python aur C me: `count_trips`), jahan road `i` `u[i]` aur `v[i]` ko jodti hai aur uska asar `w[i]` hai.
