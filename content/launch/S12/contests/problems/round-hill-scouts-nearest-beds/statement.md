A scout camp goes all around a round hill. There are `n` spots on the circle, numbered `1` to `n`. Spot `i` is next to spot `i+1`, and spot `n` is next to spot `1`.

In the evening, `scouts[i]` scouts are standing at spot `i`, and the tent at spot `i` has `beds[i]` beds. Every scout needs one bed. A scout may walk to any tent that is at most `d` steps away, going **either way** round the hill. Scouts from the same spot may go to different tents.

**Find the smallest `d` for which every scout can get a bed.** If that cannot be done for any `d`, the answer is `-1`.

Write the function `shortestWalk(n, scouts, beds)` (in Python and C: `shortest_walk`).
