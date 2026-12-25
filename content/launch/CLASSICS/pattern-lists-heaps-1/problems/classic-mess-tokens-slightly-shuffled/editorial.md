## Problem

**Sort the tokens, knowing that no slip is more than `k` places away from its place.**

```text
Input         Output
6 2           1 2 3 4 5 6
3 1 2 6 4 5
```

The tray shows 3, 1, 2, 6, 4, 5. Token 1 is the smallest of the first three slips, so it comes first. Then 2 and 3 follow, and the second group gives 4, 5 and 6.

## Understand The Problem

- `k` is a promise about the input, not a limit on the output.
- Equal tokens are all kept.
- With `k = 0` the tray is already sorted.

> **Note:** A full sort also gives the right answer, but it ignores the promise. The interview wants the work to depend on `log k`.

## Coming Up With The Solution

### Example 1: one slip far from home

Let `k` be 3 and the slips 20, 30, 40, 10, 50. The heap takes 20, 30, 40. Then 10 comes in, the heap holds four, and the smallest, 10, leaves. Next 50 comes in and 20 leaves. At the end the heap gives 30, 40 and 50.

**Why this example?** Token 10 travels exactly 3 places, the hardest case that the promise allows.

### Brute force

Each time look at the next `k + 1` slips that are left and take the smallest. That is about `n · k` steps, 500 million here, which is slow.

### Optimal

The token that belongs in the first place lies among the first `k + 1` slips, since it cannot be farther than `k` places. After it is removed, the same holds for the second place with one more slip added. So keep a min-heap. Push each slip. When the heap has more than `k` slips, pop the smallest into the answer. At the end pop the rest. The heap never holds more than `k + 1` values, so each step costs about `log k`.

## Writing The Solution

Read the input, call `sortNearly`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-mess-tokens-slightly-s-run]]

The time complexity is O(n log k) and the extra space is O(k).

Common mistake: popping when the heap has only `k` slips. Then a slip that is exactly `k` places late is missed. Sorting separate blocks fails too, because a slip can cross a border.

**A promise of at most `k` places means a heap of `k + 1`.**
