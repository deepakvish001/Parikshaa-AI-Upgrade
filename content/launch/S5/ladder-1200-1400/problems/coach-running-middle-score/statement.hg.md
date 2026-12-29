Tumhe batting order me `n` batters ke scores diye hain. Har batter ke baad tab tak ke saare scores ka **beech wala score** lo. **Saare `n` beech wale scores ka sum print karo.**

`m` scores ka beech wala score `((m + 1) / 2)`-th sabse chhota hai, neeche round karke. **Even** `m` me do beech wale hote hain: **chhota** wala lo. Barabar scores alag alag gine jaate hain.

Jaise scores `40 10 70 30 50` me beech wale `40` (sirf 40), `10` (10 aur 40: chhota wala), `40` (10 40 70), `30` (10 30 40 70: chhota wala) aur `40` (10 30 40 50 70) hain. Sum `160` hai.

`middleSum(scores)` function likho (Python aur C me: `middle_sum`). 100000 batters ho sakte hain, isliye har batter ke baad saare scores dobara sort karna bahut slow hai. Sum `10^11` tak ja sakta hai: 64-bit integer use karo (C++ aur C me `long long`, Java me `long`).
