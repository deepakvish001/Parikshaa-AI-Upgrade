Ek power grid me `n` substations aur `m` one-way lines hain. Substation `1` power plant hai. Line par power ka ek block bhejne ki ek cost hai, jo subsidy wali line par negative hoti hai. Route kisi bhi line ko kitni bhi baar le sakta hai, aur uski cost saari lines ka jod hai.

Har substation theek ek group me aata hai:

- **dark**: plant se koi route wahan nahi pahunchta;
- **broken**: pahunch sakte hain, aur har number `X` ke liye wahan ka aisa route hai jiski cost `X` se kam hai;
- **priced**: pahunch sakte hain aur uska ek sabse sasta route hai.

**Dark, broken aur priced substations ki ginti, aur saare priced substations ki sabse sasti costs ka jod print karo.**

Function `gridReport(n, lines)` likho (Python aur C me: `grid_report`) jo ye chaar numbers lautaye.
