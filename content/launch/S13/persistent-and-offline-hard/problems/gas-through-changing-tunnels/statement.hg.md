**Har meter reading ki value print karo.** Mine me `n` caves `1` se `n` hain, shuru me na tunnel khuli na gas. Phir `q` events:

- `1 a b`: `a` aur `b` ke beech tunnel khulti hai. Tunnels khulne ke order me `1, 2, 3, ...` number paati hain.
- `2 i`: tunnel `i` (theek pehle khuli) hamesha ke liye band.
- `3 c g`: cave `c` me strength `g` ka leak. `c` ka aur `c` se abhi khuli tunnels se pahunchne wale **har** cave ke meter `g` badhte hain. Baad ki tunnels ye gas nahi le jaati.
- `4 c`: cave `c` ka meter padho.

Meter kabhi nahi ghatta. Saare events pehle se pata hain.

`gasReadings(n, events)` likho (Python aur C me: `gas_readings`) jo type `4` events ki values order me lautaye.
