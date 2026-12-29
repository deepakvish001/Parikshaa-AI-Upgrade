Count the pairs of discs `(i, j)` with `i < j` that match.

- There are `n` round discs. Each has numbers from `0` to `k − 1` around its rim, and discs may have different lengths.
- Two discs **match** if the first can be made to read exactly like the second using any of these steps:
  - rotate the disc, so that reading starts at any position;
  - turn it over, so the numbers are read in the opposite direction;
  - add the same value to every number of the disc, modulo `k`.

Write the function `matchingPairs(k, discs)` (in Python and C: `matching_pairs`). **Return the number of matching pairs.**
