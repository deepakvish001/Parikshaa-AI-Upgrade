**Sabse kam kitni lanes khulne ke baad koi walkable region khaane ki saari `k` kinds bechta hai, ye batao.**

- `n` food stalls hain, number `1` se `n`, aur khaane ki `k` kinds, number `1` se `k`.
- Stall `i` sirf kind `f_i` bechta hai. Kai stalls ek hi kind bech sakte hain, aur koi kind kahin bhi na bike, ye bhi ho sakta hai.
- Shuru me koi stall juda nahi. Phir `m` two-way lanes diye gaye order me **ek-ek karke** khulti hain.
- **Walkable region** un stalls ka set hai jo khuli lanes se ek doosre tak pahunch sakte hain. Bina khuli lane wala akela stall bhi region hai.

`firstLane(n, k, m, kind, a, b)` likho (Python aur C me: `first_lane`) jo ye number lautaye. Lane `j` stalls `a[j]` aur `b[j]` ko jodti hai, aur `kind[i]` hi `f_i` hai.
