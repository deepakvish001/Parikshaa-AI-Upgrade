Roads ke tree par wo trips gino jinme courier ka paisa kabhi negative nahi hota.

- `n` branches `n - 1` roads se judi hain, aur kisi bhi do branches ke beech theek ek raasta hai.
- Har road ka paison par asar `w` hai. `w` positive ho to courier ko us par `w` rupaye **milte** hain. `w` negative ho to use `-w` rupaye **dene** padte hain. Dono directions me asar same hai.
- Trip branch `a` se theek `K` rupaye lekar shuru hoti hai aur raaste se ek alag branch `b` tak jaati hai.
- Wo **possible** hai agar har road ke baad paisa kam se kam `0` rahe.

Function `countTrips(n, K, u, v, w)` likho (Python aur C me: `count_trips`), jahan road `i` `u[i]` aur `v[i]` ko jodti hai aur uska asar `w[i]` hai. **Possible trip wale ordered pairs `(a, b)`, `a ≠ b`, ki ginti return karo.**
