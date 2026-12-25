## Problem

**Add `b[i] * b[j]` over every pair that must pass each other on the way to height order.**

```text
Input   Output
3       9
5 2 4
3 2 1
```

In sample 1 only the tallest dancer is out of place and passes the two behind.

## Understand The Problem

- A pair with the taller one in front must pass each other.
- A pair already in order, or of equal height, never needs to.
- The fewest moves make each wrong pair pass exactly once.

> **Note:** The total can reach about 2.5 * 10^15, so use 64-bit numbers.

## Coming Up With The Solution

### Example 1: two halves of two dancers

Heights `4 6 | 3 5` with bangles `2 1 | 3 2`. Height 3 goes first and passes both left dancers: `3 * (2 + 1) = 9`. Then 4 goes. Height 5 passes only 6: `2 * 1 = 2`. Inside the halves nothing is out of order, so the total is 11.

**Why this example?** It shows that one right dancer can be handled against many left dancers at once through their sum.

### Brute force

Check every pair. With 70000 dancers that is about 2.5 billion pairs.

### Optimal

Each pair in the wrong order passes exactly once, and swapping only neighbours in wrong order achieves this. Merge sort by height and keep the sum of bangles of left dancers not yet placed. When a right dancer is placed before them, add its bangles times that sum. Take from the left on equal heights.

## Writing The Solution

Read the input, call `totalClinks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:parade-bangle-clinks-height-or-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: counting equal heights as a pair that must pass.

**Weighted out-of-order pairs: merge sort and carry a sum, not a count.**
