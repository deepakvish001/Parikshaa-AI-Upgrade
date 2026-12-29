**Har crew ke liye un stations `x` ki ginti batao jinme se sirf ek ke band hone se crew fail ho jaati hai.** Depot kabhi band nahi hota.

- Metro me `n` stations aur `m` one-way tracks hain. Station `1` depot hai.
- Tracks koi round trip nahi banate. Depot se har station tak pahunch sakte hain.
- `g` crews hain. Crew me `k` teams hoti hain, jinhe depot se `k` alag stations par jaana hai.
- Station `x` band ho to koi train usme aa nahi sakti aur usse guzar nahi sakti.
- Team **phansi** hai agar uske station tak ab nahi pahunch sakte, aur isme wo team bhi hai jise khud `x` par jaana hai.
- Crew fail hoti hai jab uski **kam se kam `r`** teams phansi hon.

Function `riskyStations(n, tracks, crews)` likho (Python aur C me: `risky_stations`) jo har crew ke liye ek ginti lautaye.
