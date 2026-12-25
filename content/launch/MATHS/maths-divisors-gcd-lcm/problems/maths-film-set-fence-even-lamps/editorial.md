## Problem

**Count grid points on a polygon fence whose x + y is even.**

```text
Input   Output
4       9
0 0
6 0
3 3
0 3
```

The four sides add 3, 3, 2 and 1 lamps, so 9.

## Understand The Problem

- A lamp goes only on a point with integer coordinates and even sum.
- Corners belong to two sides but get one lamp.
- A side can be billions of units long.

> **Note:** A segment with differences `dx` and `dy` passes through a grid point every `(dx/g, dy/g)`, where `g = gcd(|dx|, |dy|)`. No smaller step lands on integers, because `dx/g` and `dy/g` share no factor.

## Coming Up With The Solution

### Example 1: one side from (1, 0) to (5, 2)

dx = 4, dy = 2, g = 2, step (2, 1). Leaving out the far end, the points are (1, 0) and (3, 1). Sums 1 and 4, so one lamp. Here u + v = 3 is odd, so the parity flips.

**Why this example?** Only one of the two points is even, and the start is the odd one.

### Brute force

Test every grid point near each side. A side of length 10^9 makes that impossible.

### Optimal

Give each side its points for `k = 0 .. g − 1`: every boundary point then belongs to one side. The sum x + y grows by `u + v` at each step, where `(u, v)` is the reduced step. If `u + v` is even, all g points have the start's parity: g lamps or none. If it is odd, the parity alternates: `(g+1)/2` lamps when the start is even, else `g/2`. The total passes 32 bits, so use 64-bit sums.

## Writing The Solution

Read the input, call `evenLamps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-film-set-fence-even-lamp-run]]

The time complexity is O(n log C), C is the largest coordinate and the extra space is O(n).

Common mistake: taking half of all the grid points. A diagonal side keeps one parity all along.

**gcd gives the number of steps, and the reduced step gives the parity.**
