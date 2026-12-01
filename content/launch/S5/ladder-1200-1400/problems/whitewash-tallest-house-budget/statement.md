Before Diwali, Rafiq bhai's whitewash crew paints the houses of a long gali in Lucknow. The `n` houses stand in a row, and house `i` (counting from 1) is `h[i]` centimetres tall.

The crew paints a **run** of houses next to each other, from house `l` to house `r`. For the whole run they rent one bamboo scaffold, and it must be as tall as the **tallest** house of the run. The rent is charged per house, so

`cost(l, r) = (the tallest h[i] with l ≤ i ≤ r) × (r - l + 1)`.

The residents' committee has given Rafiq bhai a budget of `B` rupees.

**Print the length of the longest run that costs at most `B`, and the house where it starts.** If several runs have that longest length, print the one that starts **leftmost**. If even a single house costs more than `B`, print `0 0`.

For example, with `B = 12` and the heights `6 2 3 1 4 2 1`, the run `2 3 1` (houses 2 to 4) costs `3 × 3 = 9`. Every run of 4 houses costs more than 12, so the answer is `3 2`.

Write the function `longestRun(h, B)`, which returns the length and the start. In Python and C the name is `longest_run`. With up to `200000` houses, trying every start and walking right from it can take about `2 · 10^10` steps.
