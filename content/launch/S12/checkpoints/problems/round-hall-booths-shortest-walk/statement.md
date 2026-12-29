**After each change, find the smallest `d` for which every voter can vote. If no `d` works, the answer is `-1`.**

- There are `n` booths in a circle, numbered `1` to `n`. After booth `n` comes booth `1` again.
- Booth `i` has a queue of `a_i` voters who belong to it, and **every booth can serve at most `c` voters**.
- A voter may vote at their own booth, or walk **clockwise** at most `d` booths further and vote there. So a voter of booth `n` with `d = 1` may use booth `n` or booth `1`.
- The queues change `q` times: each change `j x` sets `a_j = x` and stays for the later changes.

Write the function `shortestWalks(n, c, a, changes)` (in Python and C: `shortest_walks`) that returns the `q` answers.
