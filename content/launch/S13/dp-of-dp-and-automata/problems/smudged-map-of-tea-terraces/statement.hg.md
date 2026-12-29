**Good nakshon ki ginti batao, aur saare good nakshon par sabse chhoti walk ki lengths ka sum bhi.** Dono ko modulo `1000000007` print karo.

- Naksha `m` rows aur `n` columns ki grid hai. Har square:
  - `.`: raaste wala square, jahan chal sakte hain;
  - `#`: jhaadi wala square, jahan koi nahi chal sakta;
  - `?`: dhundhla, ya to raasta ya jhaadi.
- Har `?` ko `.` ya `#` se badalne ka har tareeka ek mumkin naksha deta hai.
- Lata ki walk **upar wali row ke pehle square** se shuru hokar **neeche wali row ke pehle square** par khatam hoti hai. Wo sirf raaste wale squares par, ek step upar, neeche, baayen ya daayen chalti hai. Ye dono squares bhi raaste wale hone chahiye.
- Walk ki length uske steps ki ginti hai.
- Naksha **good** hai agar aisi walk hai.

Function `smudgedMaps(m, n, grid)` likho (Python aur C me: `smudged_maps`) jo dono numbers lautaye.
