## Problem

**Fit a normal curve in rounds to full times and to times known only to pass a cut.**

```text
Input       Output
2           0.797885 0.602810 -0.097411
1 1 0 1     40.659615 8.459604 -7.613169
0+
3 1 40 10
30 44 40+
```

For a cut at the mean, $h = 0.797885$, so the hidden time lies that many deviations above it, with variance $1 - h^2 = 0.363380$.

## Understand The Problem

- Known times count as they are.
- A hidden time adds two things to the new variance: its distance from the new mean and its own spread.

> **Note:** The same sums fit machine lifetimes when some machines still run.

## Coming Up With The Solution

### Example 1: two cuts at 10

Take mean 10, sigma 3 and two shoppers with more than 10. The tail starts at the mean, so both are expected at 10 + 3 x 0.797885 = 12.393654. That is the new mean, and no distance is left. The variance is 9 x 0.363380 = 3.270423, so sigma is 1.808431, not 0.

**Why this example?** Without the hidden spread the curve would collapse to a point in one round.

### Brute force

Cutting each tail into 2000 strips works, but 20,000 cuts and 50 rounds make 2 billion strips.

### Optimal

Write the hidden time as $c + \sigma u$. With $h = \phi(a)/Q(a)$, $u$ has mean $d = h - a$ and variance $1 - h d$. Near the mean `math.erfc` gives $Q$. Beyond about 4 deviations use the chain of fractions for $h$: about 60 steps from the inside out, for all cuts at once. It gives $d$ directly, and $1 - h d$ turns into $d(g - d)$. The score uses $\log Q = \log \phi - \log h$.

## Writing The Solution

Read the input, call `fit_cut_times`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rounds n) and the extra space is O(n).

Common mistake: Holding $Q$ above 0 with a tiny number. The warning goes away, but at 50 deviations $h$ becomes 0 and the hidden time falls back to the old mean, below its own cut.

**Put back both the expected value and its doubt, and never divide two vanished numbers.**
