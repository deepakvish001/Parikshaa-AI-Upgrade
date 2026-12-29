**Find the smallest number of walks needed to visit all `m` given rooms.**

- There are `n` rooms, numbered `1` to `n`, joined by `n - 1` corridors, and any room can be reached from any other.
- The start is room `1`. The rooms may be visited in any order, and you may **finish in any room**.
- Walking through one corridor, in either direction, counts as **one walk**.
- **Once**, a cart may take you from where you are straight back to room `1`, counting as no walk. Using it is optional.

Write the function `fewestWalks(n, corridors, rooms)` (in Python and C: `fewest_walks`).
