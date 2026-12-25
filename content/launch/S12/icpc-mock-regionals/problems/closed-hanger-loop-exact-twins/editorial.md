## Problem

**Put the frames on a closed loop with exactly `k` neighbouring pairs of the same colour.**

```text
Input   Output
3 2     1 1 2 2 1 3
3 2 1
```

With counts 3, 2, 1 and `k = 2`, the loop `1 1 2 2 1 3` has twins at places 1-2 and 3-4 only. It has 4 blocks, which is `6 - 2`.

## Understand The Problem

- The loop closes, so the last and the first place also form a pair.
- Twins plus colour changes is always `N`.
- Any loop that fits is accepted.

> **Note:** A loop can never have exactly one colour change, because you must come back to the colour you started with.

## Coming Up With The Solution

### Example 1: one large colour

Take counts 5, 2, 1 and `k = 2`. Then `D = 6` blocks, and each colour may own at most 3. The limits are 3, 2, 1, which add to 6. So the large colour has blocks of 1, 1 and 3 frames, and the other three blocks sit between them. That gives 2 twins inside the long block.

**Why this example?** A colour with too many blocks would touch itself.

### Brute force

Try every order of the frames. It works only for about ten frames.

### Optimal

Count blocks, not twins. A loop with `D > 0` changes has exactly `D` blocks, so colours with `b` blocks need `1 ≤ b ≤ c` and `b ≤ D // 2`, with all `b` adding to `D`. If the limits are too small or `D` is below the number of colours, print -1. Otherwise place the colours, most blocks first, at positions 0, 2, 4 and so on, then 1, 3, 5. Finally, give one block of each colour all its extra frames.

## Writing The Solution

Read the input, call `hangFrames`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:closed-hanger-loop-exact-twins-run]]

The time complexity is O(N + m log m) and the extra space is O(N).

Common mistake: using the limit `(D + 1) // 2`, which is right for a straight line but not for a loop.

**For exact counts of equal neighbours, think in blocks first.**
