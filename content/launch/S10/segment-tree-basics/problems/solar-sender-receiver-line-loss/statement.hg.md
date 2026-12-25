Ek power line par `n` ghar hain, jinka number power ke behne ki direction me badhta hai. Ghar `i` ke do daam hain: wo `s[i]` value ki power **bhej** sakta hai, aur power **lene** par use `w[i]` ka fayda hota hai.

Ek deal me sender `i` aur receiver `j` chunte hain, jahan `i < j` ho. Do padosi gharon ke beech ka har wire span `c` units kha jaata hai, to deal ki value `s[i] + w[j] - c * (j - i)` hai. Ye negative bhi ho sakti hai.

Tumhe `q` events kram se milte hain:

- `1 i x y`: ab `s[i] = x` aur `w[i] = y`.
- `2 l r 0`: **`l ≤ i < j ≤ r` wali deal ki sabse badi value print karo.**

Theek ek sender aur ek receiver chunna zaroori hai. Function `bestDeals(c, send, receive, events)` likho (Python aur C me: `best_deals`) jo type 2 events ke answers lautaye.
