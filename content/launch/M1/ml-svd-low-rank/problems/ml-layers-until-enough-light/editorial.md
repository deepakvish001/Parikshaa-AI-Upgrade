## Problem

**For every wish find the fewest layers that together hold at least that share of the light.**

```text
Input           Output
1               1 0.640000
3 2 4           2 1.000000
0 4             0 0.000000
3 0             2 1.000000
0 0
0.64 0.65 0 1
```

The lights are 16 and 9. After one layer the share is 0.64, so the wish 0.64 is met and 0.65 is not.

## Understand The Problem

- The light of a layer is the square of its singular value.
- The total light is also the sum of the squares of all numbers in the table.
- A share equal to the wish is enough.

> **Note:** This share is often called explained energy. When every column has mean 0 it is the explained variance of principal components.

## Coming Up With The Solution

### Example 1: three layers

Let the singular values be 6, 3 and 2. The lights are 36, 9 and 4, in all 49. The shares are 0, 36 / 49 = 0.7347, 45 / 49 = 0.9184 and 1. A wish of 0.9 needs 2 layers.

**Why this example?** Without squares the shares would be 6 / 11 = 0.5455 and 9 / 11 = 0.8182, and the wish of 0.9 would wrongly need 3 layers.

### Brute force

For every wish start again and add layer after layer. With 20000 wishes and 60 layers that is up to 1.2 million small steps. It becomes really slow when the singular values are worked out again for each wish.

### Optimal

One case needs the singular values only once. The shares with a 0 in front form a rising list. `np.searchsorted` finds, for all wishes together, the first place that is not below the wish. Taking $10^{-9}$ off the wish first makes equal shares count as reached.

## Writing The Solution

Read the input, call `layers_needed`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m · n · s + q · log s), where s = min(m, n) and the extra space is O(m · n + q).

Common mistake: Comparing rounded numbers directly. The share 0.9 can come out as 0.8999999999999999, and then one layer too many is printed.

**Square, add up, divide, and leave a little room for rounding.**
