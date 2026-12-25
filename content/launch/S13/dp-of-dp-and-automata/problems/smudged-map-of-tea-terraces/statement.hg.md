Ek chai ka bagaan pahaadi par hai. Uska naksha ek grid hai jisme `m` rows (terraces, upar se neeche) aur `n` columns hain. Har square inme se ek hai:

- `.` raaste wala square hai, jahan chal sakte hain;
- `#` chai ki jhaadiyon se bhara square hai, jahan koi nahi chal sakta;
- `?` dhundhla hai: ye ya to raasta hai ya jhaadi, aur kisi ko nahi pata kaun sa.

Lata ki jhopdi **sabse upar wali row ke pehle square** par hai. Tolne wala shed **sabse neeche wali row ke pehle square** par hai. Wo sirf raaste wale squares par chal sakti hai, aur ek step me upar, neeche, baayen ya daayen wale agle square par jaati hai. Jhopdi aur shed ke squares bhi raaste wale hone chahiye. Walk ki length uske steps ki ginti hai.

Har `?` ko `.` ya `#` se badalne ka har tareeka ek mumkin naksha deta hai. Naksha **good** hai agar Lata jhopdi se shed tak chal sakti hai.

**Good nakshon ki ginti batao, aur saare good nakshon par sabse chhoti walk ki lengths ka sum bhi.** Dono ko modulo `1000000007` print karo.

Function `smudgedMaps(m, n, grid)` likho (Python aur C me: `smudged_maps`) jo dono numbers lautaye.
