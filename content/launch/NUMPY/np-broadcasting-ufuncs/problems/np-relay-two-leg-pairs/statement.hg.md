Ek school ke paas do-leg relay ke liye `n` runners hain. Runner `i` pehli leg mein `first[i]` milliseconds leta hai aur doosri leg mein `second[i]` milliseconds. Team ek ordered pair hai: pehli leg ke liye runner `i` aur doosri ke liye **koi doosra** runner `j`. Team ka time `first[i] + second[j]` hai.

**`relay_pair(first, second, mark)` likho.** `first` aur `second` length `n` ke `int64` arrays hain, `mark` ek integer hai. Chaar integers ka tuple `(best, i, j, good)` return karo:

- `best`: sabse chhota team time;
- `i`, `j`: us time wali team (runners `0` se number hote hain); tie mein sabse chhota `i`, phir sabse chhota `j`;
- `good`: kitni teams ka time `mark` ya usse kam hai.

Arrays ko badalna nahi hai. Program bahut saari squads padhta hai, tumhara function call karta hai aur tuple print karta hai.
