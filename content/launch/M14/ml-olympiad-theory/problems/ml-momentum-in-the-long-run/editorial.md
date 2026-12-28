## Problem

**Give the long-run rate of each momentum setting, name the best, and give the rate that no rule with this memory can beat.**

```text
Input         Output
1             0.800000000 0.500000000 0.750000000
2 3           1 4 0.500000000
1 9
0 0.2 0
0 0.25 0.25
1 0.1 0.5
```

Curvatures 1 and 9 have square roots 1 and 3, so the floor is 2 / 4 = 0.5, and setting 1 reaches it.

## Understand The Problem

- The bowl splits into single directions; the slowest one sets the rate.
- Both first points are free, so every root can really show up.
- A double root adds a factor `k`, which does not change the long-run rate.

> **Note:** More momentum is not always better. Past the meeting point of the roots the size is $\sqrt{\beta}$ for kind 0, and it only grows.

## Coming Up With The Solution

### Example 1: one flat direction

Take h = 1, step 0.16, kind 0. Without momentum the rate is 0.84. With momentum 0.36 the equation is z*z - 1.2z + 0.36 = 0, a double root 0.6. With momentum 0.64: 1.48 squared is below 4 * 0.64, so the roots are complex with size 0.8. Slower again.

**Why this example?** It shows the two real roots meeting, which is the best moment, and what happens after.

### Brute force

Solve the root equation for each setting and curvature, 250 million times at the largest size, and search the floor numerically.

### Optimal

Both roots have size at most `r` exactly when $|a| \le r + b / r$ and $b \le r^2$: a triangle. The points `(a, b)` of a rule lie on a straight line as the curvature grows, so if the two end curvatures are inside, all are. On that line $1 - a + b$ equals the curvature times $q + s$. Inside the triangle it lies between $(1 - r)^2$ and $(1 + r)^2$, so $\sqrt{H / h} \le (1 + r) / (1 - r)$. Solve for `r`; heavy ball meets it.

## Writing The Solution

Read the input, call `long_run`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + m) and the extra space is O(m).

Common mistake: Reading only the real part of complex roots. A swinging direction still has size $\sqrt{b}$.

**Turn "converges at rate r" into a shape, and one straight line answers both questions.**
