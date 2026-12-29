Wo sabse pehla minute nikaalo jab tug junction `n` par pahunch sake.

`n` junctions `m` two-way taxiways se jude hain. Tug minute `0` par junction `1` se shuru hota hai. Ek taxiway paar karne me theek `1` minute lagta hai.

Junction `i` par light number `p[i]` hai. `p[i] = 0` to light nahi. Warna har us minute `t` par junction **red** hai jahan `t % p[i] = p[i] - 1`, aur red minute par tug wahan nahi ho sakta.

Tug **khada nahi reh sakta**, siwaye holding bay wale junction (`bay[i] = 1`) ke, jahan kitne bhi minute ruk sakta hai. Rukne ka matlab agle minute bhi wahin hona, to red minute me ruk nahi sakta. Junctions aur taxiways jitni baar chaaho use karo.

**Wo pehla minute lautao**, ya `-1` agar kabhi pahunch hi na sake.

Function `earliestMinute(n, p, bay, edges)` likho (Python aur C me: `earliest_minute`).
