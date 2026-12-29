Tree ke kaun se nodes kholein ki profit sabse zyada ho, jab har khule ka zyada se zyada ek khula padosi ho. `n` stall spots `n - 1` lanes se jude hain, to kisi bhi do ke beech theek ek raasta hai. Stall `i` kholne par `worth[i]` rupaye milte hain.

**Har khule stall ka zyada se zyada ek khula padosi ho sakta hai** (padosi jo ek lane se juda ho). Lane ke dono sire khule hain to us lane par guard rakhna padta hai, uske `cost` par.

**Sabse bada total profit nikalo: khule stalls ki worth, minus guards ka kharch.** Niyam maante hue koi bhi stalls khol sakte ho, ek bhi na kholna bhi chalega.

Function `bestProfit(n, worth, lanes)` likho (Python aur C me: `best_profit`), jahan har lane `(u, v, cost)` hai.
