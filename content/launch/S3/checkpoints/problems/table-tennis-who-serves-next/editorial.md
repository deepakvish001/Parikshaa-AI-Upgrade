## Problem

**For each score, say who serves the next point.**

```text
Input     Output
4         A
2 4 0 0   B
2 4 2 1   A
2 4 4 4   B
2 4 5 4
```

With k = 2 and m = 4, the scores 0 : 0, 2 : 1 and 4 : 4 have 0, 1 and 4 moves of the serve, so A, B, A. At 5 : 4 there are 5 moves, so B.

## Understand The Problem

- `k` is the length of a serving block in the normal part.
- `m` is the score both players need before the serve moves after every point.
- Only the number of moves matters: even is `A`, odd is `B`.

> **Note:** The condition `2m` is a multiple of `k` means the two parts join without a broken block.

## Coming Up With The Solution

### Example 1: a short game with blocks of 3

Take k = 3 and m = 3. At 3 : 2 five points are played, one full block, so B serves. At 3 : 3 two blocks are done, so A serves. At 4 : 3 one more point moves the serve to B.

**Why this example?** It crosses from the normal part into the late part, where the counting changes.

### Brute force

Play point by point and move the serve when the rule says so. The scores reach 2·10^9 and there are 10^4 of them, so this is far too slow.

### Optimal

Let `p = a + b`. In the normal part the serve has moved `p / k` times, rounded down. If both players have at least `m`, first count the `2m / k` moves up to `m : m`, then add one move for each of the `p - 2m` later points. The answer is the parity of this count. Keep `p` in a 64-bit type.

## Writing The Solution

Read the input, call `serverNext`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:table-tennis-who-serves-next-run]]

The time complexity is O(1) for each score and the extra space is O(1).

Common mistake: testing whether one of the players has `m` points. The late rule needs both of them.

**A turn that rotates is decided by the count of rotations modulo the number of players.**
