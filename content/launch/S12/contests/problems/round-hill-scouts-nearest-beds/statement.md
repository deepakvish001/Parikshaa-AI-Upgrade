**Find the smallest `d` for which every scout can get a bed. If no `d` works, the answer is `-1`.**

- There are `n` spots on a circle, numbered `1` to `n`. Spot `i` is next to spot `i+1`, and spot `n` is next to spot `1`.
- `scouts[i]` scouts stand at spot `i`, and the tent there has `beds[i]` beds.
- Every scout needs one bed.
- A scout may walk to any tent at most `d` steps away, going **either way** round the circle.
- Scouts from the same spot may go to different tents.

Write the function `shortestWalk(n, scouts, beds)` (in Python and C: `shortest_walk`).
