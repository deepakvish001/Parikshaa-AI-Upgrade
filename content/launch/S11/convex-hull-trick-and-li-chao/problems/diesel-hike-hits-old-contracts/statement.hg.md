Ek board par harvesting contracts hain. Har contract ka fixed charge `f` aur hourly rate `r` hai, to `h` ghante ki keemat `f + r * h` hai. Shuru me board khaali hai. `q` events aate hain:

- `1 f r`: ek naya contract judta hai.
- `2 d e`: **is waqt board par jitne contracts hain**, un sab ka hourly rate `d` aur fixed charge `e` badh jaata hai. Baad wale contracts par asar nahi.
- `3 h`: board ke saare contracts me `h` ghanton ki sabse kam keemat kya hai? Board khaali ho to jawab `-1`.

Contract kabhi hatta nahi, aur poochne se khatam nahi hota. Daam ki badhotri judti jaati hai.

**Type 3 ke har event ka jawab do.**

Function `cheapestQuotes(q, kind, x, y)` likho (Python aur C me: `cheapest_quotes`): event `i` ka type `kind[i]` hai aur numbers `x[i]`, `y[i]` hain (type 3 me `y[i]` 0 hai). Jawab kram se lautao.
