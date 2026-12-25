## Problem

**For every temple, find the common dial size that needs the fewest replacements, and that number.**

```text
Input   Output
2       6 2
2 7 9   4 2
2 5 8
```

The first temple has 7 and 9. Both have 6 full jumps, so both become 6 with one replacement each. The second temple has 5 and 8, and both become 4.

## Understand The Problem

- A full jump `k` is one with `gcd(k, m) = 1`.
- Replacements are counted over all dials of the temple together.
- Temples are answered separately.

> **Note:** The new size is always smaller than the old one, so every chain reaches 1.

## Coming Up With The Solution

### Example 1: dials with 9 and 16 marks

9 becomes 6, then 2, then 1. 16 becomes 8, then 4, then 2, then 1. The first size on both chains is 2. It costs 2 replacements for 9 and 3 for 16, so 5 in all.

**Why this example?** The two chains have different lengths, so replacing both at the same time would miss the meeting point.

### Brute force

Write every chain by counting full jumps one at a time, keep the sizes all chains share, and take the largest. Counting alone takes about m steps for one size.

### Optimal

The number of full jumps is `phi(m)`. Draw an edge from `m` to `phi(m)`: this is a tree with root 1. The best common size is the lowest common ancestor of all dials, because a deeper meeting point saves one replacement for every dial. A parent is always smaller, so to join two sizes replace the larger one until they are equal. Sieve phi and depth once, then the total is the sum of depths minus `k` times the depth of the meeting size.

## Writing The Solution

Read the input, call `meetDials`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:temple-dials-meet-same-count-run]]

The time complexity is O(M log log M + sum of k · log M), M is the largest size and the extra space is O(M).

Common mistake: replacing both sizes together. It works only when they are equally deep.

**A function that always makes a number smaller turns the numbers into a tree.**
