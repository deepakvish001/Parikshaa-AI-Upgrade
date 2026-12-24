## Problem

**Serve needs from the smallest until one does not fit, and report the count and the water left.**

```text
Input    Output
6        4 3
8 2 3
5 4 5
12 6 0
3 0 0
6 0 0
10 0 0
25
```

3, 5, 6 and 8 use 22 of the 25 drums. The next need is 10, so 4 homes are served and 3 drums stay.

## Understand The Problem

- Order of service is by need, smallest first.
- A home is never half served.
- The water and the total need are far beyond 32 bits.

> **Note:** Once one need does not fit, all later ones are larger and cannot fit either.

## Coming Up With The Solution

### Example 1: a tanker that runs short

Needs 2, 7, 9 with w = 10. Serve 2, leaving 8. Serve 7, leaving 1. 9 does not fit. The answer is 2 homes and 1 drum.

**Why this example?** It ends with some water left that nobody can use.

### Brute force

Search all homes each time for the next smallest need. With 30000 homes that is about 900 million checks.

### Optimal

The inorder walk of the tree gives needs in rising order. Push while going left, pop one home, stop if its need is larger than the water, else subtract it, count it and move right. No sorting is needed and the walk can end early.

## Writing The Solution

Read the input, call `homesServed`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:water-tanker-smallest-needs-fi-run]]

The time complexity is O(n) and the extra space is O(h).

Common mistake: using an int for the water or for the total.

**An inorder walk can stop as soon as the answer is known.**
