## Problem

**Count the diagonals whose two sides hold numbers of inside integer points that differ by at most `d`.**

```text
Input   Output
4 2     1
0 0
4 0
4 4
0 2
```

The diagonal from (0,0) to (4,4) gives 3 and 1 points, the other diagonal gives 5 and 1. With d = 2 only the first is fair.

## Understand The Problem

- A tuft is an integer point strictly inside one part.
- Points on the fence or on the rope are not counted.
- Every rope is one unordered pair of non-neighbouring posts.

> **Note:** The answer is at most about 800 million, but areas need 64-bit integers.

## Coming Up With The Solution

### Example 1: one rope of a small meadow

Take the square with corners (0,0), (6,0), (6,6), (0,6) and the rope from (0,0) to (6,6). One triangle has twice the area 36 and 18 points on its sides, so it holds (36 - 18 + 2) / 2 = 10 points. The other triangle holds 10 too.

**Why this example?** It shows that no point has to be visited: area and side points are enough.

### Brute force

Try every rope and test every integer point. The meadow may hold about 10^14 points, so this is hopeless.

### Optimal

For a polygon with integer corners, twice the number of inside points equals twice the area minus the boundary points plus 2. Prefix sums of cross products give the area of posts `i..j`, and prefix sums of side gcds give its boundary points; the rope adds gcd(dx, dy). The other part has all inside points minus the first part minus the gcd(dx, dy) - 1 points on the rope. As `j` moves forward the first part only grows, so the difference never decreases. Two pointers find the first and the last fair `j` for each `i`. Each rope is found from both ends, so halve the sum.

## Writing The Solution

Read the input, call `fairRopes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-herds-one-rope-meadow-run]]

The time complexity is O(n log V), V is the largest coordinate and the extra space is O(n).

Common mistake: forgetting that the points on the rope belong to neither side.

**On a lattice, area and boundary points count the inside for you.**
