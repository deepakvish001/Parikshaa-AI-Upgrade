## Problem

**Find the chance that two people with random arrival times are at the bus stand together, as an exact fraction.**

```text
Input         Output
2             11 36
60 60 10 10   3 8
10 10 5 0
```

In case 1 the bad triangles have side 50 each, so the good area is 3600 − 2500 = 1100 out of 3600.

## Understand The Problem

- The pair of arrival times is one point of a rectangle of size `P × Q`.
- All points are equally likely, so probability is area divided by `P · Q`.
- They miss if `y − x > a` or `x − y > b`, where `x` is Ravi's time and `y` is Meena's.

> **Note:** Time is not only whole minutes, so counting minute pairs gives a different and wrong answer.

## Coming Up With The Solution

### Example 1: a short window against a long one

Take `P = 2`, `Q = 10`, `a = 1`, `b = 0`. Meena is too late when `y > x + 1`: `h = 9`, twice the area is 81 − 49 = 32. Ravi is too late when `x > y`: `h = 2`, twice the area is 4. Twice the total is 40, so the good part is 40 − 32 − 4 = 4, and the chance is 1/10.

**Why this example?** Here the triangle sticks far out of the rectangle, so the cut matters.

### Brute force

Cut Ravi's window into one minute strips and add a trapezoid for each. It is exact, but takes about 10^10 steps for 10^4 large cases.

### Optimal

A bad region starts as a right triangle of side `h = Q − a` against the corner. If `h > P` the part beyond `x = P` is a smaller triangle of side `h − P`, which is removed. So twice the area is `max(0,h)² − max(0,h−P)²`. Do the same for Ravi with `h = P − b` and width `Q`. Subtract both from `2PQ`, divide by `2PQ` and reduce by the gcd. The squares reach 10^12, so use 64-bit numbers.

## Writing The Solution

Read the input, call `meetChance`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-two-friends-at-bus-stand-run]]

The time complexity is O(t · log(P·Q)) and the extra space is O(1).

Common mistake: forgetting to cut the triangle when one window is much shorter than the other.

**A random time is a length; two random times are an area.**
