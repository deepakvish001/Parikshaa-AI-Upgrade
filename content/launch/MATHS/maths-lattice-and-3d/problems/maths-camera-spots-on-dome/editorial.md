## Problem

**Count the integer points on a sphere of radius R whose height lies in a given band.**

```text
Input   Output
3 3     30
-3 3    8
0 1     1
3 3
```

For R = 3 the layers 0, 1, 2, 3 hold 4, 4, 8 and 1 points, and layers below 0 mirror them, so the whole sphere has 30.

## Understand The Problem

- Only points exactly on the dome count.
- Height can be negative.
- R is fixed, the band changes.

> **Note:** R² passes 32 bits, but it is never needed: only R - z and R + z are factored.

## Coming Up With The Solution

### Example 1: one layer of the dome of radius 5

At height 3 the circle is x² + y² = 16, from (5-3)(5+3) = 2·8. All of it is the prime 2, so there are 4 pairs: (±4, 0) and (0, ±4).

**Why this example?** The two factors share the prime 2, and its powers must be joined.

### Brute force

Try every x at every height and test for a square. That is about R² = 9·10^10 steps for one question.

### Optimal

A layer z holds the pairs with x² + y² = (R-z)(R+z). A smallest prime factor table up to 2R factors both parts in a few steps. Add the exponents of equal primes, then apply the two squares count. Layer -z equals layer z. Prefix sums over all layers answer each band in O(1).

## Writing The Solution

Read the input, call `countSpots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-camera-spots-on-dome-run]]

The time complexity is O(R log R + q) and the extra space is O(R).

Common mistake: applying the formula to each factor alone, or counting 4 points at the poles.

**Cut a sphere into circles, and count circles with prime factors.**
