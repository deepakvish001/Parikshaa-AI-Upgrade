The cyber crime cell has seized `n` round cipher discs. Each disc has numbers from `0` to `k − 1` written around its rim, and different discs may have different lengths.

Two discs **match** if the first can be made to read exactly like the second using any of these steps:

- rotate the disc, so that reading starts at any position;
- turn the disc over, so that the numbers are read in the opposite direction;
- add the same value to every number of the disc, modulo `k`.

**Count the pairs of discs `(i, j)` with `i < j` that match.**

Write the function `matchingPairs(k, discs)` (in Python and C: `matching_pairs`) that returns this count.
