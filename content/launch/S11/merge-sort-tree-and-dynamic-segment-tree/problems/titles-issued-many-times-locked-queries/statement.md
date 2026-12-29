A register has `n` entries, and entry `i` stores the title code `titles[i]`. A title is **in demand** in a stretch of entries if it appears there at least `m` times; `m` is fixed for the whole input. **For each question about entries `l` to `r`, find how many different titles are in demand there.**

Each question is **locked** with the previous answer:

- You get two numbers `x` and `y`, and the real ends are `l = x XOR last` and `r = y XOR last`.
- `last` is the previous answer, and `0` for the first question.

Write the function `popularTitles(titles, m, asks)` (in Python and C: `popular_titles`), where each question is `(x, y)`. It returns the answers in order.
