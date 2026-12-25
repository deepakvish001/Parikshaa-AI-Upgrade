## Problem

**Count the pairs of discs that are the same after rotating, turning over and adding a constant.**

```text
Input     Output
4 10      3
3 1 2 4
3 7 9 6
3 4 2 1
3 1 2 5
```

Discs 1, 2 and 3 are one shape, so they give 3 pairs. Disc 4 has another shape.

## Understand The Problem

- The added value may be different for each pair.
- Discs of different lengths never match.
- Turning over changes the reading direction, not the numbers.

> **Note:** Trying all k shifts is impossible, since k can be 10^9.

## Coming Up With The Solution

### Example 1: one disc of length 3

Take disc 0 4 5 with k = 10. Its differences are 4, 1, 5, as the last one goes from 5 back to 0. Turned over they become 5, 9, 6. The least rotations are (1,5,4) and (5,9,6), so the name is (1,5,4).

**Why this example?** It shows that the shift disappears and both directions give one name.

### Brute force

Compare each pair of discs, each start and both directions. With 10^5 discs that is billions of comparisons.

### Optimal

Differences of neighbours do not change when a constant is added, and they fix the disc up to that constant. Rotating the disc rotates this list. Turning it over reverses it and negates each value mod k. So the smallest rotation of the list, or of the reversed negated list, whichever is smaller, is one name for all matching discs. Find the smallest rotation in linear time with two pointers, and count equal names in a map.

## Writing The Solution

Read the input, call `matchingPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:seized-code-discs-that-match-run]]

The time complexity is O(S · log n), S is the total length and the extra space is O(S).

Common mistake: reversing the differences without changing their signs.

**Remove the constant with differences, then remove the rotation with a least rotation.**
