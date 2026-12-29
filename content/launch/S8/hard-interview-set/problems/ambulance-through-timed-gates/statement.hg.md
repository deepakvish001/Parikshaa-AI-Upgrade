**Ambulance junction `1` se minute `0` par chalti hai. Wo junction `n` par sabse jaldi kis minute pahunchegi, ye batao.** Agar kabhi nahi pahunch sakti, to `-1` print karo.

City me `n` junctions aur `m` two-way roads hain. Har road ke liye:

- `w`: road paar karne ke minute;
- ek gate jo cycle repeat karta hai: `g` minute **khula**, phir `r` minute **band**. Pehla khula period minute `0` se shuru hota hai.

Ambulance minute `x` par road me tabhi ghus sakti hai jab **poora** crossing ek khule period ke andar fit ho: `c = g + r` ke saath, yaani `(x mod c) + w ≤ g`. Wo junction par jitna chahe ruk sakti hai.

Function `earliestArrival(n, roads)` likho (Python aur C me: `earliest_arrival`).
