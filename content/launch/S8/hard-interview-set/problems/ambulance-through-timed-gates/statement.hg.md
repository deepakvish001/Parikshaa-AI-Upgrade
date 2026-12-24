Ek city me `n` junctions aur `m` two-way roads hain. Ambulance minute `0` par junction `1` se chalti hai aur use junction `n` wale hospital pahunchna hai.

Road `i` paar karne me `w` minute lagte hain. Road par ek gate hai jo cycle repeat karta hai: `g` minute **khula**, phir `r` minute **band**. Pehla khula period minute `0` se shuru hota hai.

Ambulance minute `x` par road me tabhi ghus sakti hai jab **poora** crossing ek khule period ke andar fit ho: `c = g + r` ke saath, yaani `(x mod c) + w ≤ g`. Wo junction par jitna chahe ruk sakti hai.

**Sabse jaldi kis minute par ambulance junction `n` pahunchti hai, ye batao.** Agar kabhi nahi pahunch sakti, to `-1` print karo.

Function `earliestArrival(n, roads)` likho (Python aur C me: `earliest_arrival`).
