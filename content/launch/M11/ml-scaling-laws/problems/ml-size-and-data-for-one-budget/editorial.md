## Problem

**Share a fixed training budget between model size and tokens so that the predicted loss is the smallest.**

```text
Input                            Output
1                                10.000000000 10.000000000 4.000000000 3.162277660
2 100000 0.5 100000 0.5 6e20 3   0.000000000 0.500000000 8.100000000
1e10 4e10 1e8
```

Both parts have the same factor and power, so size and tokens must be equal: ten billion each, with one unit of loss from each part above the floor of 2.

## Understand The Problem

- The logarithms in the output are taken by the driver; return the plain size and tokens.
- `extra` compares two runs of the same budget, so a larger model reads fewer tokens.
- `extra` is never below zero, apart from rounding.

> **Note:** The floor $E$ changes the loss but not the best split, because it does not depend on $N$.

## Coming Up With The Solution

### Example 1: unequal powers

Take $A = 4$, $\alpha = 1$, $B = 1$, $\beta = 0.5$ and $C = 6 \cdot 16 = 96$. Then $N^{1.5} = (4 / 0.5) \cdot 16^{0.5} = 32$, so $N = 32^{2/3}$, about 10.08, and $D$ is about 1.587. The size part is 0.397 and the data part 0.794: not equal, one is twice the other, just as $\beta$ is half of $\alpha$.

**Why this example?** It shows that the two parts of the loss are not equal at the best point; their slopes are.

### Brute force

Search over $\log N$ by the sign of the slope, 200 halvings for each budget. It works, but it hides how the answer depends on the budget.

### Optimal

With $D = C / (6N)$ the loss is $E + A N^{-\alpha} + B (6/C)^{\beta} N^{\beta}$. Its slope is zero when $\alpha A N^{-\alpha} = \beta B (6/C)^{\beta} N^{\beta}$, so

$$N^{\alpha + \beta} = \frac{\alpha A}{\beta B} \cdot \left( \frac{C}{6} \right)^{\beta}$$

In $\log N$ the loss is a sum of two convex curves, so this is the only minimum. The budget enters as $C^{\beta / (\alpha + \beta)}$, which gives `grow` at once. For the other sizes put $C / (6M)$ back into the law.

## Writing The Solution

Read the input, call `split_budget`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) and the extra space is O(m).

Common mistake: Making the two parts equal. That is right only when $\alpha = \beta$.

**At the best split the last flop helps the same amount on either side.**
