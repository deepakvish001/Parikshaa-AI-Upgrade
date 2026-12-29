`n` houses stand in a row, and house `i` (counting from 1) is `h[i]` centimetres tall. A **run** is a set of houses next to each other, from house `l` to house `r`. Its cost is

`cost(l, r) = (the tallest h[i] with l ≤ i ≤ r) × (r - l + 1)`.

**Print the length of the longest run that costs at most `B`, and the house where it starts.** If several runs have that length, print the **leftmost** one. If even a single house costs more than `B`, print `0 0`.

For example, with `B = 12` and the heights `6 2 3 1 4 2 1`, the run `2 3 1` (houses 2 to 4) costs `3 × 3 = 9`. Every run of 4 houses costs more than 12, so the answer is `3 2`.

Write the function `longestRun(h, B)` (in Python and C: `longest_run`), which returns the length and the start. With up to `200000` houses, trying every start and walking right from it can take about `2 · 10^10` steps.
