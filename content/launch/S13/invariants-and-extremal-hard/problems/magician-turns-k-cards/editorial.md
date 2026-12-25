## Problem

**Decide whether row `a` can become row `b` by reversing windows of exactly `k` cards.**

```text
Input         Output
1             YES
6 4
1 2 3 4 5 6
2 3 1 4 5 6
```

Only the cards 1, 2, 3 change places, in a cycle of length 3. Such a cycle is 2 swaps, an even number, and with `k = 4` every trick makes 2 swaps. All even permutations can be made here, so the answer is YES.

## Understand The Problem

- The window has exactly `k` cards, not at most `k`.
- Equal cards cannot be told apart.
- The rows may be equal, then the answer is YES.

> **Note:** The trick is its own inverse, so reaching works in both directions.

## Coming Up With The Solution

### Example 1: a thin row

Take `n = 4`, `k = 3` and the row 1 2 3 4. The two tricks give 3 2 1 4 and 1 4 3 2. Together they turn the circle by 2: 3 4 1 2. Nothing else appears, so 2 3 4 1 is impossible.

**Why this example?** Parities of swaps alone do not explain thin rows.

### Brute force

Collect all reachable rows. With 10 different cards there are millions, but for small rows this search shows the pattern.

### Optimal

Sort the cases. For `n = k` there is only the mirror. For `n = k + 1` a trick is a mirror of the circle of `n` places, so `b` must be a turn or a mirror of `a`, for even `n` only half of them. In longer rows with even `k`, all permutations are possible if `k % 4 = 2`, and only even ones if `k % 4 = 0`. With odd `k`, odd and even places stay apart. For `k % 4 = 3` both parts are free, for `k % 8 = 1` both must be even, for `k % 8 = 5` both have the same parity. With `n = k + 2` and odd `k`, the even places only turn like a circle, and the turn fixes the parity of the odd places. Two equal cards in a part free its parity. String matching finds the turns.

## Writing The Solution

Read the input, call `canReach`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:magician-turns-k-cards-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting the thin case `n = k + 2`, which first differs at `n = 9`.

**Let a small search show the invariants, and test the thin cases apart.**
