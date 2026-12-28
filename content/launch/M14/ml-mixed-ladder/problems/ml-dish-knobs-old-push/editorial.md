## Problem

**Find the two knobs with the best long-run shrinking over a range of stiffness, then compare the promised and the real number of steps.**

```text
Input             Output
1                 0.250000000 0.250000000 3 6
2 1.000 9.000 8
1.000 9.000
1.00 1.00
```

For stiffness 1 to 9 both knobs are 0.25 and the factor is 0.5, so 3 steps are promised, while the run needs 6.

## Understand The Problem

- Only `flat` and `steep` decide the knobs; `stiff` is used in the run alone.
- The promise is about the long run, so the real count is often larger and sometimes smaller.
- The first step has no earlier move to repeat.

> **Note:** The steps needed grow with the square root of steep / flat, while without the second knob they grow with steep / flat itself.

## Coming Up With The Solution

### Example 1: a range from 1 to 4

The roots are 1 and 2. So a = 4 / 9 and the factor is (2 - 1) / (2 + 1) = 1/3, which makes b = 1/9. For shrink 20, 1/3 to the power 2 is 0.111, still above 0.05, and the power 3 is 0.037. The promise is 3.

**Why this example?** The numbers are small enough to check that both ends give a quadratic with two equal solutions: 2/3 squared is 4/9 = 4b.

### Brute force

Try many pairs of knobs, or narrow both ranges step by step, and measure the worst end each time. This needs thousands of trials a case, and plain loops over 40,000 directions make the run slow too.

### Optimal

A miss like $z^k$ needs $z^2 - (1 + b - ah) z + b = 0$. The two solutions multiply to $b$, so the slow one is at least $\sqrt{b}$, with equality only if $(1 - \sqrt{b})^2 \le ah \le (1 + \sqrt{b})^2$. The smallest $b$ that lets the whole range fit touches both ends, and that fixes both knobs. Then run all directions as one array.

## Writing The Solution

Read the input, call `set_knobs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k d) and the extra space is O(d).

Common mistake: Counting the promise with b and not with its square root. The miss shrinks by $\sqrt{b}$ in a step.

**Let both ends of the range just touch the limit, and both knobs follow.**
