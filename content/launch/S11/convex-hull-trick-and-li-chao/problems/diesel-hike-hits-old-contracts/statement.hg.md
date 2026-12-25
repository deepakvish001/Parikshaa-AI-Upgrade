Gaon me harvesting contracts ka ek board hai. Har contract ka ek fixed charge `f` aur hourly rate `r` hai, to us par `h` ghante ke kaam ki keemat `f + r * h` hai. Shuru me board khaali hai. Phir ek ke baad ek `q` events hote hain:

- `1 f r`: board par ek naya contract lagta hai.
- `2 d e`: diesel mehenga hota hai. **Is waqt board par jitne contracts hain**, un sab ka hourly rate `d` aur fixed charge `e` badh jaata hai. Baad me lagne wale contracts par asar nahi hota.
- `3 h`: ek kisan board ke saare contracts me se `h` ghanton ki sabse kam keemat poochta hai. Board khaali ho to jawab `-1` hai.

Contract kabhi hatta nahi, aur poochne se khatam nahi hota. Daam ki badhotri judti jaati hai: purana contract kai baar mehenga ho sakta hai.

**Type 3 ke har event ka jawab do.**

Function `cheapestQuotes(q, kind, x, y)` likho (Python aur C me: `cheapest_quotes`): event `i` ka type `kind[i]` hai aur numbers `x[i]`, `y[i]` hain (type 3 me `y[i]` 0 hai). Jawab kram se lautao.
