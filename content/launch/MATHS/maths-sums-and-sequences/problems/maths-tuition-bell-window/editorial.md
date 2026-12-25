## Problem

**Count the rings of a regular bell inside each period.**

```text
Input     Output
10 15 4   0
0 9       2
11 40     2
26 69     1
69 70
```

The bell rings at 10, 25, 40, 55, 70. The period 26 to 69 holds only 40 and 55, so its answer is 2.

## Understand The Problem

- `s` is the first ring and `k` is the gap.
- Both `L` and `R` belong to the period.
- A period can be fully before the first ring.

> **Note:** The minutes are too large to walk through, so the answer has to come from division.

## Coming Up With The Solution

### Example 1: bell from minute 3 with gap 4

With s = 3 and k = 4 the rings are 3, 7, 11, 15, 19. Take the period 8 to 19. Rings up to 19 are (19 - 3) // 4 + 1 = 5. Rings up to 7 are (7 - 3) // 4 + 1 = 2. The answer is 3, for 11, 15 and 19.

**Why this example?** The right end is a ring and the left end is just after a ring, so both ends are tested.

### Brute force

Ring the bell again and again up to R. With a gap of 1 and R of 10^12 that is 10^12 steps for one period.

### Optimal

Rings at minute `x` or earlier are `s + j * k ≤ x`, so `j` runs from 0 to `floor((x - s) / k)`. That gives `floor((x - s) / k) + 1` rings, and 0 if `x < s`. Rings in `[L, R]` are those up to `R` without those up to `L - 1`.

## Writing The Solution

Read the input, call `countBells`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-tuition-bell-window-run]]

The time complexity is O(q) and the extra space is O(1).

Common mistake: computing `(R - L) // k + 1`. The same length can hold a different number of rings, depending on where it starts.

**Count up to the right end, then remove what lies before the left end.**
