## Problem

**Add, over all stretches, the number of bags that cannot be removed in pairs of equal parity.**

```text
Input   Output
3       6
3 5 4
```

In 3 5 4 only the two odd bags 3 and 5 can ever leave together. So 3 5 leaves nothing and 3 5 4 leaves one bag. With the singles and 5 4 the total is 6.

## Understand The Problem

- Only the parity of each number matters.
- A removed pair closes the gap, so new pairs can appear.
- Every stretch is audited alone.

> **Note:** The order of removals never changes how many bags stay.

## Coming Up With The Solution

### Example 1: a short row by hand

Take 2 4 1. The signs by parity are +1, +1, -1. Flip the second place: +1, -1, -1. The sum is -1, so one bag stays. Indeed 2 and 4 leave and 1 is left.

**Why this example?** It shows that the two even neighbours cancel only after the sign flip makes them opposite.

### Brute force

Simulate every stretch and remove pairs until none is left. There are 5 billion stretches, so even a fast stack from each left end is far too slow.

### Optimal

Give a bag +1 if value plus place is even, else -1. Two neighbours of equal parity then have opposite signs. Removing them keeps the sum, and the later places move by two, so their signs do not change. You can remove while two neighbours have opposite signs. At the end all signs are equal, so the bags left are exactly the absolute value of the sum. Starting a stretch at another place only flips all signs, which keeps the absolute value. So a stretch leaves |P[r] - P[l]| for prefix sums P. Sort the n + 1 prefix values. The value at position i adds P[i] times (2i - n) to the total.

## Writing The Solution

Read the input, call `totalLeft`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rack-audit-leftover-bag-total-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: counting even minus odd without the flip. It ignores that only neighbours leave together.

**When neighbours vanish in pairs, try alternating signs and look for a sum that never changes.**
