**Count the ways to choose blankets for `n` cots in a circle, modulo `10^9 + 7`.** Answer `q` such questions.

The cots are numbered `1` to `n`, so cot `n` is next to cot `1`. Every cot gets one blanket in one of `m` colours, with unlimited blankets of each colour.

Two neighbouring cots are a **matching pair** if their blankets have the same colour. Required:

- exactly `k` matching pairs, and
- no three cots in a row, going around the circle, with the same colour.

Two ways are different if some cot number gets a different colour.

Write the function `countColourings(q, n, m, k)` (in Python and C: `count_colourings`), where the three lists hold the values of each question.
