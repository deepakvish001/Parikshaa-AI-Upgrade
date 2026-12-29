Rooms `n` nodes ka tree banate hain: room `1` entrance hai, aur room `i > 1` room `parent[i]` se khulta hai. Room `i` kholne se balance me `value[i]` judta hai, jo negative bhi ho sakta hai. **Har room `v` ke liye sabse bada total balance batao, aur sabse kam levels jin se wo milta hai.**

- Room `v` se apne neeche **poore levels** kholte ho.
- `k` levels matlab `v` ke neeche wale hisse ka har room jo `v` se `k` se kam steps neeche hai. To `k = 1` sirf `v` kholta hai, aur `k = 2` me `v` se khulne wale saare rooms bhi.
- Kam se kam ek level kholna zaroori hai.

Function `openLevels(n, parent, value)` likho (Python aur C me: `open_levels`) jo rooms `1, 2, ..., n` ke liye ye do numbers de.
