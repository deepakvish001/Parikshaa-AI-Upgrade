A blood camp puts `n` recovery cots in a **circle** in a round hall. The cots are numbered `1` to `n`, so cot `n` is next to cot `1`. Every cot gets one blanket in one of `m` colours. There is an unlimited number of blankets of each colour.

Two cots next to each other are a **matching pair** if their blankets have the same colour. The camp wants:

- exactly `k` matching pairs, and
- no three cots in a row, going around the circle, with the same colour.

**Count the ways to choose the blankets**, modulo `10^9 + 7`. Two ways are different if some cot number gets a different colour. Answer `q` such questions.

Write the function `countColourings(q, n, m, k)` (in Python and C: `count_colourings`), where the three lists hold the values of each question.
