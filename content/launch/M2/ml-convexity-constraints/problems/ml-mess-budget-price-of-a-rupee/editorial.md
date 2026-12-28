## Problem

**Spend the budget exactly so that the weighted squared miss is smallest, and tell how this smallest value reacts to the budget.**

```text
Input        Output
1            8.000000000 5.000000000
2 18.00      -4.000000000 8.000000000
10.00 6.00
1.00 2.00
1.00 4.00
```

Four rupees are missing. Both items give up money until one more rupee taken from either would hurt equally: 2·1·2 / 1 = 4 and 2·4·1 / 2 = 4.

## Understand The Problem

- The change of item i grows with its rate and shrinks with its weight.
- The price is negative when money is short, positive when there is too much, and 0 when the wish fits.
- Amounts below 0 are allowed here.

> **Note:** If amounts below 0 were forbidden, setting them to 0 would break the budget. That is a harder problem of its own.

## Coming Up With The Solution

### Example 1: rice and oil

Wishes 3 and 2, rates 1 and 1, weights 1 and 3, budget 9. Four rupees are left over. The sum of c²/w is 1 + 1/3 = 4/3, so the price is 2·4 / (4/3) = 6. The items grow by 6/2 = 3 and 6/6 = 1. The complaint is 9 + 3 = 12.

**Why this example?** Here money is left over, so the price is above 0: more money would only add to the complaint.

### Brute force

Write n + 1 equations and eliminate. For 25000 items the table needs 5 GB, and the work grows with the cube of n.

### Optimal

At the best split $2 w_i (x_i - a_i) = \mu c_i$ for one number $\mu$, so $x_i = a_i + \mu c_i / (2 w_i)$. Put this into the budget: $\mu = 2 (B - \sum c_i a_i) / \sum (c_i^2 / w_i)$. The complaint becomes $(B - \sum c_i a_i)^2 / \sum (c_i^2 / w_i)$. Its slope in B is again $\mu$, so $\mu$ is the price.

## Writing The Solution

Read the input, call `split_budget`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Losing the sign or the factor 2 of the price. Test it: solve for B and for B + 0.01 and compare the two complaints.

**The multiplier is not a helper to throw away; it is the price of the limit.**
