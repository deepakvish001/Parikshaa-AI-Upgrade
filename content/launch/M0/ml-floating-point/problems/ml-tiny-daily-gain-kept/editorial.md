## Problem

**Find the total growth of each fund from its daily gains, with right digits even when the growth is tiny.**

```text
Input         Output
1             4.000000000003e-12 3.200000000000e-01 -7.500000000000e-01
3 2
1e-12 3e-12
0.1 0.2
-0.5 -0.5
```

Fund 1 grows by 4e-12 and a tiny bit more, fund 2 by 0.32, and fund 3 loses three quarters of its money.

## Understand The Problem

- A row is one fund, so the sum runs along `axis=1`.
- The tolerance follows the size of the answer: for a growth of 4e-12, an error of 1e-16 is already too much.
- Losses are negative gains; the same formula holds.

> **Note:** Model training and bank interest meet the same trouble: many steps, each multiplying by a number very close to 1.

## Coming Up With The Solution

### Example 1: two tiny days

Gains 2e-10 and 3e-10. The logs of `1 + g` are almost the gains themselves, and their sum is about 5e-10. Coming back gives 5e-10 plus the product 6e-20. A float holds all of this easily, because no 1 is stored beside it.

**Why this example?** It shows that the small numbers fit well on their own. Only the 1 beside them pushes their digits out.

### Brute force

Multiply the factors with 60 digits instead of 16. It is right, but every multiplication is done in software, far slower than NumPy.

### Optimal

The log of a product is the sum of the logs. `np.log1p(gains)` gives the logs of `1 + g` straight from the gains. Add along each row, then `np.expm1` turns the sum into the product minus 1.

## Writing The Solution

Read the input, call `total_growth`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d) and the extra space is O(n d).

Common mistake: Using the careful function at only one end. Going back with `np.exp(s) - 1` stores a number near 1 again and loses the same digits.

**Never let a tiny number sit beside a 1 if you need its digits later.**
