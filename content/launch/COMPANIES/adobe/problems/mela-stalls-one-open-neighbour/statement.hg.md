Ek mela ground me `n` stall spots hain jo `n - 1` lanes se jude hain, is tarah ki kisi bhi do spots ke beech chalne ka theek ek hi raasta hai. Committee chunti hai ki kaun se stalls **khulenge**. Stall `i` kholne par `worth[i]` rupaye kamaai hoti hai.

Bheed ka niyam hai: **har khule stall ka zyada se zyada ek khula padosi ho sakta hai** (padosi wo stall hai jo ek lane se juda ho). Agar kisi lane ke dono sire khule hain, to committee ko us lane par guard rakhna padta hai aur uska `cost` dena padta hai.

**Sabse bada total profit nikalo: saare khule stalls ki worth, minus guards ka kharch.** Niyam maante hue koi bhi stalls khol sakte ho, ek bhi na kholna bhi chalega.

Function `bestProfit(n, worth, lanes)` likho (Python aur C me: `best_profit`), jahan har lane `(u, v, cost)` hai.
