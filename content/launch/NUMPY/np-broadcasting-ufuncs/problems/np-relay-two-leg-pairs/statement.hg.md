**`relay_pair(first, second, mark)` likho.** `first` aur `second` length `n` ke `int64` arrays hain: runner `i` pehli leg me `first[i]` milliseconds aur doosri me `second[i]` leta hai. Team ordered pair hai: pehli leg ke liye runner `i`, doosri ke liye **koi doosra** runner `j`, time `first[i] + second[j]`. `mark` integer hai. Chaar integers `(best, i, j, good)` return karo:

- `best`: sabse chhota team time;
- `i`, `j`: us time wali team (`0` se number); tie me sabse chhota `i`, phir sabse chhota `j`;
- `good`: kitni teams ka time `mark` ya usse kam hai.

Arrays ko mat badlo. Program bahut saari squads padhta hai, tumhara function call karta hai aur tuple print karta hai.
