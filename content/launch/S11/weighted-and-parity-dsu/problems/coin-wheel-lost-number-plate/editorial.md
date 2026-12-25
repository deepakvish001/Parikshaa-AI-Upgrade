## Problem

**Keep the largest possible wheel size up to date, and answer how many steps separate two linked coins.**

```text
Input     Output
4 6       0
1 1 2 5   0
1 2 3 4   -9
2 3 1     6
1 1 3 3   3
2 3 1     ?
2 1 4
```

Coins 1, 2 and 3 get 0, 5 and 9. The note from 1 to 3 says 3 steps, but the numbers say 9. They differ by 6, so K must divide 6, and the largest is 6.

## Understand The Problem

- A note fixes the difference of two slots modulo K, not as a plain number.
- Without loops every K fits, so the answer after a note is `0`.
- K can only become smaller, never larger.

> **Note:** A note from a coin to itself with `d` steps already says that K divides `d`.

## Coming Up With The Solution

### Example 1: three coins in a triangle

Take notes 1 to 2 with 4 steps, 2 to 3 with 4 steps, and 1 to 3 with 3 steps. The chain puts coin 3 at 8, the last note puts it at 3. The mismatch is 5, so K is 5, and coin 1 is 2 steps after coin 3.

**Why this example?** The note with fewer steps is not wrong. It only shows that the wheel is small enough to go round.

### Brute force

Rebuild numbers for all coins by walking the graph after every line, then take the gcd over all notes. With 30000 lines this is about a billion steps.

### Optimal

Build a union-find where each coin stores its plain distance from its parent. For a note, find both roots and distances `pa` and `pb`. If the roots differ, hang the smaller tree and give its root the distance `pa + d - pb`, with the sign turned if you hang the other one. If the roots are equal, the mismatch is `pa + d - pb`; set `g = gcd(g, m)`. A question in one group is `pb - pa`, taken modulo `g` when `g` is not zero. Distances reach about `3 · 10^13`, so use 64 bits.

## Writing The Solution

Read the input, call `wheelLog`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:coin-wheel-lost-number-plate-run]]

The time complexity is O(q log n) and the extra space is O(n).

Common mistake: Treating a mismatch as a false note and throwing it away. Every note is true; the mismatch is the only thing that tells you about K.

**When the modulus is unknown, every loop is a clue: take the gcd of the mismatches.**
