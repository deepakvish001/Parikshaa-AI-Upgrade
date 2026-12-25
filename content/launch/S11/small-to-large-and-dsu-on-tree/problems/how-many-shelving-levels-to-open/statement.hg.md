Ek archive ke store `n` rooms ke tree me bane hain. Room `1` entrance hai, aur room `i > 1` room `parent[i]` se khulta hai. Room `i` kholne se din ka balance `value[i]` se badalta hai: visitor fees minus running cost, isliye ye negative bhi ho sakta hai.

Room `v` se shuru karne wala guide apne neeche **poore levels** kholta hai. `k` levels matlab `v` ke neeche wale hisse ka har room jo `v` se `k` se kam steps neeche hai. To `k = 1` sirf `v` kholta hai, aur `k = 2` me `v` se khulne wale saare rooms bhi. Kam se kam ek level kholna zaroori hai.

**Har room `v` ke liye sabse bada total balance batao, aur sabse kam levels jin se wo milta hai.**

Function `openLevels(n, parent, value)` likho (Python aur C me: `open_levels`) jo rooms `1, 2, ..., n` ke liye ye do numbers de.
