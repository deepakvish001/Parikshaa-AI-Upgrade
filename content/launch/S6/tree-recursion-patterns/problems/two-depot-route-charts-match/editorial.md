## Problem

**Decide whether two trees have the same shape and the same numbers in the same places.**

```text
Input          Output
6              1
4 2 9 -1 6 5
6
4 2 9 -1 6 5
```

Both charts start at 4, have 2 on the left and 9 on the right, and so on down to the last stop, so the answer is 1.

## Understand The Problem

- The input gives two trees, one after the other.
- Left and right are different places.
- The answer is a single `1` or `0`.

> **Note:** Having the same numbers is not enough. They must sit in the same places.

## Coming Up With The Solution

### Example 1: one stop moved

Take the charts `7 3 5` and `7 3 -1 5`. The top stops are both 7, and both have 3 on the left. In the first chart, 5 is to the right of 7. In the second chart, the right place of 7 is empty, because 5 is below 3. One side is empty and the other is not, so the answer is 0.

**Why this example?** Both charts hold the numbers 7, 3 and 5, yet they are not copies.

### Brute force

Name every stop by the turns from the top, such as left then right. Collect the pairs of turns and number for each chart and compare the two sets. It is correct, but long turn names cost O(n · h) time and memory.

### Optimal

Walk the two trees together. At each step you hold one place from each tree. If both are empty, that part matches. If only one is empty, the charts differ. If both exist, the numbers must be equal, and then the left parts and the right parts must match too. The first difference ends the search, so at most n places are compared.

## Writing The Solution

Read the input, call `sameChart`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-depot-route-charts-match-run]]

The time complexity is O(n) and the extra space is O(h), h is the height.

Common mistake: returning true when only one of the two places is empty. An extra stop then goes unnoticed.

**To compare two trees, move through both at once.**
