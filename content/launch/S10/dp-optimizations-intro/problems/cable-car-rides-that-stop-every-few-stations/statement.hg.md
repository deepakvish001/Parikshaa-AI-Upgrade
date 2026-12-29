Station `1` se station `n` tak ke alag alag trips gino.

- Stations `1` se `n` hain. `n` se pehle har station `i` par ek tarah ki car hai.
- Wo sirf upar jaati hai: `i` se tum `i + s[i]`, `i + 2·s[i]`, aur aise hi `m[i]`-ve stop tak utar sakte ho, `n` se aage kabhi nahi.
- Jahan utro, wahan khadi car le sakte ho.

**Station `n` par khatam hone wale alag trips gino.** Trips alag hain agar utarne wale stations ka set alag ho. Ginti modulo `1000000007` print karo.

Function `countTrips(n, s, m)` likho (Python aur C me: `count_trips`). Lists `s` aur `m` me `n − 1` values hain.
