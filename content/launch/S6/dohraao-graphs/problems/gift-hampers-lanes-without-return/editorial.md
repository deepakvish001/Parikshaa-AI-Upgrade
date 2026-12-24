## Problem

**Find the shortest ride that starts at the shop and reaches every hamper junction.**

```text
Input   Output
5 2     12
1 3
1 9
2 2
2 5
4 5
```

The needed lanes are 1-2 (3), 2-4 (2) and 2-5 (5), in total 10. Twice that is 20. The farthest hamper is junction 5, at 8, so the ride is 12.

## Understand The Problem

- The colony is a tree rooted at the shop.
- A lane is needed when some hamper lies below it.
- The ride ends at a hamper, so one way home is saved.

> **Note:** There is no search over orders. The tree forces which lanes are used, and only the end point is free.

## Coming Up With The Solution

### Example 1: two arms of different length

Take a shop with two lanes, of length 2 and 7, both ending at a hamper. Going there and back on both costs 18. Ending at the far one saves 7, so the answer is 11: ride 2, come back 2, ride 7.

**Why this example?** It shows that the order matters only through where the ride ends.

### Brute force

Try every order of the hampers and add up the distances. Ten hampers already give millions of orders.

### Optimal

A needed lane has to be ridden down, and ridden up again unless the ride ends below it. A round trip would cost twice the needed length. The lanes not ridden twice form the path from the shop to the last hamper, so pick the deepest hamper. Parents are numbered before children, so one backward pass marks the needed lanes and one forward pass gives depths.

## Writing The Solution

Read the input, call `shortestRide`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:gift-hampers-lanes-without-ret-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: subtracting the deepest junction of the whole colony instead of the deepest hamper.

**Walk a tree twice over, then take back one longest path.**
