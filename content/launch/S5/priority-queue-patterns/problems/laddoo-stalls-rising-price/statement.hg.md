1 se `n` numbered `n` stalls hain. Stall `i` par pehla laddoo `a[i]` paise ka hai, aur **us stall ka har agla `d[i]` paise mehnga**: `a[i]`, `a[i] + d[i]`, `a[i] + 2·d[i]`, aur aage. `d[i] = 0` matlab daam fix. Kisi stall par laddoo khatam nahi hote. Kisi bhi stall se kitne bhi le sakte ho.

**Theek `k` laddoo ka sabse kam kul daam print karo.**

`minCost(a, d, k)` function likho (Python aur C me: `min_cost`) jo wo total lautaaye.

Total `2147483647` paar kar sakta hai: 64-bit number use karo (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt` ya dhyaan se sum).
