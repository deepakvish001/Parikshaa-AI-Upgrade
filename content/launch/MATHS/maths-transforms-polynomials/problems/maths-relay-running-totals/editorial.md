## Problem

**Sum the scoreboard readings from day `l` to day `r`, when the daily points follow a polynomial.**

```text
Input   Output
1 4     20
2 4     4
1 3     20
2 2     2
3 4
1 1
```

With f(x) = 2x the board shows 2, 6 and 12 over the first three days.

## Understand The Problem

- `points[i]` is `f(i+1)`; no other value of f is given.
- The board starts from zero on day `l`.
- Every answer is taken modulo 998244353.

> **Note:** A polynomial of degree at most D is fixed by its values at D+1 points, and Lagrange's formula gives its value anywhere, also modulo a prime larger than D.

## Coming Up With The Solution

### Example 1: constant points

If f is always 3 and the stretch is days 2 to 4, the board shows 3, 6, 9, so the score is 18. By the formula, (4+1)·9 - (6+9+12) = 45 - 27 = 18.

**Why this example?** It checks the split of the weight by hand.

### Brute force

Add day after day. A stretch can have 10^18 days, so this is impossible.

### Optimal

Day x is counted `r - x + 1` times, which is `(r+1) - x`. So the score is `(r+1)(P(r)-P(l-1)) - (Q(r)-Q(l-1))`. P has degree k+1 and Q degree k+2. Build f at 0 .. k+2, take prefix sums, and interpolate with prefix and suffix products at r and l-1.

## Writing The Solution

Read the input, call `seasonScores`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-relay-running-totals-run]]

The time complexity is O((q + 1) · k) and the extra space is O(k).

Common mistake: using k+2 points for Q. Its degree can be k+2, so it needs k+3 values.

**Sums of polynomials are polynomials of one degree more, so a few values are enough.**
