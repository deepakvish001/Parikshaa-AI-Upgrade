## Problem

**Write `p/q` in base `b` with exactly `k` digits after the point.**

```text
Input       Output
11 16 2 4   0.1011
```

The whole part of `11/16` is 0. The remainder is 11. Doubling gives 22, so the digit is 1 and 6 remains. Then 12 gives digit 0, 24 gives digit 1 with 8 left, and 16 gives digit 1. The text is `0.1011`.

## Understand The Problem

- `p/q` is the distance, and `b` is the base of the board.
- `k` is the number of places after the point. All of them must be filled.
- Digits after the `k`-th are thrown away, without rounding.

> **Note:** `k` can be 100000, far more digits than any floating-point number keeps.

## Coming Up With The Solution

### Example 1: one fifth in base 3

Take `p = 1`, `q = 5`, `b = 3`, `k = 4`. The whole part is 0 and `r = 1`. Then 3 gives digit 0. 9 gives digit 1 and leaves 4. 12 gives digit 2 and leaves 2. 6 gives digit 1 and leaves 1. The text is `0.0121`.

**Why this example?** The remainder returns to 1, so you can see the block `0121` starting again.

### Brute force

For each place i, compute `p` times `b` to the power `i`, divide by `q`, and take the remainder by `b`. The numbers grow to thousands of digits, so it is slow for large `k`.

### Optimal

Write the whole part `p // q` in base `b` as usual. What is left is `r / q`, a number below 1. Multiply it by `b`: the whole part of the result is the next digit, because every digit moves one place left. So `r = r * b`, the digit is `r // q`, and `r = r % q` is what is still to be written. Each place costs one multiplication and one division, so `k` places take `k` steps. Only whole numbers are used, and `r * b` needs 64 bits.

## Writing The Solution

Read the input, call `boardText`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-distance-board-fraction-run]]

The time complexity is O(k) and the extra space is O(k).

Common mistake: using a floating-point number for the fraction. The first digits look right and the later ones are noise.

**Long division works in every base: multiply the remainder by the base.**
