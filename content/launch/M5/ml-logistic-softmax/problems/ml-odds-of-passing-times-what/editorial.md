## Problem

**Say by what number a planned change multiplies each student's odds of passing, and what the new chance is.**

```text
Input                  Output
1                      2.718281828 0.731058579
3 2                    1.000000000 0.200000000
0.50 -1.00             0.135335283 0.288765406
0.5000 0.2000 0.7500
2.00 0.00
2.00 1.00
0.00 2.00
```

Student 3 takes 2 more of a feature with weight -1, so the odds 3 are multiplied by 0.135335. That gives 0.406006, and 0.406006 / 1.406006 is 0.288765.

## Understand The Problem

- The multiplier does not depend on the old chance, only on the weights and the change.
- The same multiplier moves a chance near one half a lot and a chance near 0 or 1 very little.
- A multiplier below 1 lowers the chance; exactly 1 leaves it alone.

> **Note:** The model is a straight line for the logarithm of the odds, not for the chance. That is why "one more hour adds 5 percent" is wrong for most students.

## Coming Up With The Solution

### Example 1: one more mock test

Let the weight be 0.7 and the change 1, so the multiplier is about 2. A student at 0.5 has odds 1, then 2, and the chance is about 0.67. A student at 0.9 has odds 9, then 18, and the chance is about 0.95.

**Why this example?** The same extra test gives 0.17 to one student and 0.05 to the other, while the odds double for both.

### Brute force

Going student by student and feature by feature takes at most 60,000 steps, so it is fast enough; the array form says the same in one line.

### Optimal

Subtract the model for the old features from the model for the new ones: the constant and the old features disappear, and the log odds move by the sum of weight times change. `change @ w` gives that sum for all students. Its exponential is the multiplier $m$. The new chance is $\frac{m p}{m p + 1 - p}$, which is also right for $p = 0$ and $p = 1$, since the bottom is never 0.

## Writing The Solution

Read the input, call `after_the_change`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d) and the extra space is O(n).

Common mistake: Multiplying the chance by the factor. For a chance of 0.6 and a factor of 2.2 that would give 1.32, which is no chance at all.

**Weights add in the log odds, so their effects multiply in the odds.**
