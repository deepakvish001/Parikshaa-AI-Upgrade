## Problem

**Count the seconds up to T at which exactly one of the bells rings.**

```text
Input   Output
3 12    4
2 3 4
```

The single bells ring 6, 4 and 3 times. The pairs meet 2, 3 and 1 times, and all three meet once. So the count is 13 - 2 · 6 + 3 · 1 = 4.

## Understand The Problem

- A bell rings at the multiples of its period.
- A set of bells rings together at the multiples of the LCM of its periods.
- With at most 15 bells there are fewer than 33000 sets.

> **Note:** The periods are different, but one period may divide another.

## Coming Up With The Solution

### Example 1: two bells, one inside the other

Take periods 2 and 4 and T = 8. Bell 2 rings at 2, 4, 6, 8, and bell 4 at 4, 8. The single bells give 4 + 2 = 6. The pair meets twice, and both of those seconds were counted two times, so take away 2 · 2 = 4. The answer is 2: seconds 2 and 6.

**Why this example?** One period divides the other, so the pair must use the LCM 4 and not the product 8.

### Brute force

Visit every second and count the bells ringing. With T = 10^12 this never finishes.

### Optimal

A second with m ringing bells appears in C(m, s) sets of size s. Give size s the weight (-1)^(s-1) · s. The sum over s of (-1)^(s-1) · s · C(m, s) is 1 when m = 1 and 0 for every larger m. So exactly the lonely seconds are counted. Build the LCM of each set from a smaller set, and stop it at T + 1 so that it never overflows. Add weight · (T / LCM).

## Writing The Solution

Read the input, call `soloSeconds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lone-temple-bell-seconds-run]]

The time complexity is O(2^k · log T) and the extra space is O(2^k).

Common mistake: using weight 1 for a single and -1 for a pair. That counts the seconds with at least one bell, which is a different question.

**For "exactly one", a set of size s weighs s with alternating sign.**
