## Problem

**Find the smallest gap between two toys of the same kind, and that kind.**

```text
Input         Output
6             2 4
4 7 9 4 7 4
```

The kind 4 stands at positions 1, 4 and 6, so its gaps are 3 and 2. Kind 7 has gap 3.

## Understand The Problem

- The gap is the difference of positions, so neighbours have gap 1.
- With equal gaps, the pair with the earlier left toy wins.
- With no twins, print `-1 -1`.

> **Note:** Only neighbouring copies of a kind can give the smallest gap.

## Coming Up With The Solution

### Example 1: a tie between two kinds

Take kinds 3, 8, 3, 8. At position 3, kind 3 was last seen at position 1: gap 2. At position 4, kind 8 was last seen at position 2: gap 2 again. It is not strictly smaller, so the answer stays `2 3`.

**Why this example?** Both pairs have gap 2 and the tie rule picks the one that starts earlier.

### Brute force

Compare every pair of toys. With `10^5` toys this is about `5 · 10^9` comparisons.

### Optimal

While walking along the shelf, keep the last position of each kind. For the current toy the closest earlier twin is exactly that one. Update the best only when the new gap is strictly smaller. Pairs with the same gap are met in the order of their right ends, which is also the order of their left ends, so the first one found is the right one. Then store the current position.

## Writing The Solution

Read the input, call `closestTwins`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:closest-twin-toys-shelf-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping the first position of a kind, which makes close twins look far apart.

**"Nearest equal" questions need only the last place you saw each value.**
