`n` sessions hain; session `i` ko minute `start[i]` se minute `end[i]` tak ek hall chahiye. **Bache hue saare sessions ke liye kam se kam kitne halls kaafi hain, ye batao.**

- Minute `t` par khaali hua hall usi minute `t` par shuru hone wale session ko mil sakta hai.
- Tum **zyada se zyada `k` sessions cancel** kar sakte ho.
- `fixed[i] = 1` wala session **cancel nahi** ho sakta.

Function `fewestHalls(n, k, start, end, fixed)` likho (Python aur C me: `fewest_halls`). Agar har session cancel ho sakta hai aur `k` ijazat deta hai, to jawab `0` hai.
