A puzzle maker in Pune has `n` wooden tiles with different positive numbers. She wants to sell some of them as a set for a "find the sum" puzzle. Buyers must not find a cheap answer inside the set itself.

A set of tiles is **safe** if no tile of the set equals the sum of exactly `k` tiles of the set. In such a sum the same tile may be used several times. For `k = 2` the set `2 3 5` is not safe because `2 + 3 = 5`, and `2 4` is not safe because `2 + 2 = 4`. For `k = 3` the set `2 4` is safe, but `2 4 8` is not, because `2 + 2 + 4 = 8`.

**Choose at least `n / (k + 1)` tiles that form a safe set.** Such a set always exists. It does not have to be the largest one. If there are several, print any one of them.

Write the function `safeTiles(k, tiles)` (in Python and C: `safe_tiles`) that returns the chosen numbers.
