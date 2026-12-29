`n` bunkar ek tree banate hain; har bunkar ke paas ek saree hai jiske border design ka number `design[i]` hai. **Har bunkar `v` ke liye batao ki `v` ka school sabse lambi kitni run dikha sakta hai.**

- Bunkar `1` founder hai. Baaki har bunkar `i` ne ek teacher `parent[i]` se seekha hai, aur `parent[i] < i`.
- Bunkar `v` ka **school** matlab `v` aur wo sab jinhone `v` se seedha ya doosron ke zariye seekha.
- Do bunkaron ka design number same ho sakta hai.
- School ek **run** `x, x+1, ..., y` tab dikha sakta hai jab run ka har number school ki kam se kam ek saree par ho.

Function `longestRuns(n, parent, design)` likho (Python aur C me: `longest_runs`) jo bunkar `1` se `n` tak ke `n` jawab lautaye.
