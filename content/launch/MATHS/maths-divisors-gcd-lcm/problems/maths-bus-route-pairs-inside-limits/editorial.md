## Problem

**Count the pairs with gcd `g` and lcm `l` inside `[lo, hi]`, and the smallest difference.**

```text
Input        Output
3 180 1 50   2 21
```

Coprime splits of 60 give (3, 180), (9, 60), (12, 45), (15, 36); two fit under 50.

## Understand The Problem

- Both gaps must be inside the limits, not only one.
- A pair and its swap are one pair, because `a ≤ b`.
- All values go up to 10^12, so loop over divisors, not over gaps.

> **Note:** For any two numbers, `gcd × lcm = a × b`, and the gcd divides the lcm.

## Coming Up With The Solution

### Example 1: g = 2 and l = 24

l / g = 12. The splits of 12 are 1·12, 2·6 and 3·4. The split 2·6 shares a factor 2, so it is dropped. The pairs are (2, 24) and (6, 8).

**Why this example?** One split looks fine but would change the gcd to 4.

### Brute force

Try every pair in the range. With a range of 10^12 that is about 10^24 pairs.

### Optimal

Write `a = g·p` and `b = g·q`. Then gcd(a, b) = g exactly when gcd(p, q) = 1, and the lcm is then `g·p·q`, so `p·q = l/g`. The smaller of p and q is at most the square root of l/g, about 10^6. For every divisor p up to the root, take q = (l/g)/p, check that they are coprime and that `g·p ≥ lo` and `g·q ≤ hi`. As p grows the difference shrinks, so the last pair found has the smallest one.

## Writing The Solution

Read the input, call `routePairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-bus-route-pairs-inside-l-run]]

The time complexity is O(√(l/g) · log(l/g)) and the extra space is O(1).

Common mistake: forgetting that p and q must be coprime.

**Take out the gcd, and the lcm becomes a product of two coprime numbers.**
