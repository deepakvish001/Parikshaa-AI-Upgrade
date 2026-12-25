At the school annual day the chairs stand in `rows` rows and `cols` columns, and every chair has a token number on it. A volunteer walks over the chairs **ring by ring**. Ring 1 is the outer border of the hall, ring 2 is the border of what is left inside it, and so on until no chair is left.

In every ring he starts at its top-left chair. In rings 1, 3, 5, ... he walks **clockwise** (first to the right). In rings 2, 4, 6, ... he walks **anticlockwise** (first downwards). If a ring is only one row, he walks it from left to right. If it is only one column, he walks it from top to bottom. Each chair is visited exactly once.

He counts the chairs as he walks, and **the count does not start again at a new ring**. He picks up the token of chair number `k`, `2k`, `3k`, ... of his walk. **Find the tokens he picks, in order.**

Write the function `prizeTokens(grid, k)` (in Python and C: `prize_tokens`) that returns this list.
