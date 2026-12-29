`n` stage hands aur `m` stages hain, aur har hand ko theek ek stage par bhejna hai. **Travel aur chai ka sabse chhota total batao.** Agar kisi hand ko kahin nahi rakha ja sakta, to jawab `-1` hai.

- Hand `i` ko stage `j` par bhejne ka travel kharch `d[i][j]` rupaye hai. Agar `d[i][j]` `-1` hai, to wo hand us stage par kaam nahi kar sakta.
- Agar stage `j` par `k` hands kaam karte hain, to uska chai bill `c[j] * k * k` rupaye hai.

Function `cheapestCrew(n, m, c, d)` likho (Python aur C me: `cheapest_crew`) jo ye total lautaye.
