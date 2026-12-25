Ek airport me `n` junctions hain jo `m` two-way taxiways se jude hain. Ek tug minute `0` par junction `1` se shuru karta hai aur use junction `n` pahunchna hai. Ek taxiway chalne me theek `1` minute lagta hai.

Junction `i` par ek crossing light hai jiska number `p[i]` hai. `p[i] = 0` ka matlab koi light nahi. Warna junction har us minute `t` par **red** hai jahan `t % p[i] = p[i] - 1`, aur red minute par tug wahan nahi ho sakta.

Tug **khada nahi reh sakta**, siwaye un junctions ke jahan holding bay hai (`bay[i] = 1`), wahan wo kitne bhi minute ruk sakta hai. Rukne ka matlab agle minute par usi junction par hona hai, to wo red minute me nahi ruk sakta. Junctions aur taxiways ko wo jitni baar chahe use kar sakta hai.

**Sabse pehla minute batao jab tug junction `n` par ho sakta hai.** Agar wo kabhi nahi pahunch sakta, to jawab `-1` hai.

Function `earliestMinute(n, p, bay, edges)` likho (Python aur C me: `earliest_minute`).
