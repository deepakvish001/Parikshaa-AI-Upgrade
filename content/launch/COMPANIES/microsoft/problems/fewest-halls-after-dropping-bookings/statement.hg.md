Ek college fest me `n` sessions hain. Session `i` ko minute `start[i]` se minute `end[i]` tak ek hall chahiye. Minute `t` par khaali hua hall usi minute `t` par shuru hone wale session ko mil sakta hai.

Organisers kiraya bachane ke liye **zyada se zyada `k` sessions cancel** kar sakte hain. Jis session me `fixed[i] = 1` hai usme chief guest hai aur use **cancel nahi** kar sakte.

**Bache hue saare sessions ke liye kam se kam kitne halls kaafi hain, ye batao.**

Function `fewestHalls(n, k, start, end, fixed)` likho (Python aur C me: `fewest_halls`). Agar har session cancel ho sakta hai aur `k` ijazat deta hai, to jawab `0` hai.
