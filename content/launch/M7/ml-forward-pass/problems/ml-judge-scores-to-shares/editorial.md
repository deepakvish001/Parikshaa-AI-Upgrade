## Problem

**Turn every row of raw scores into shares that add up to 1, and name the grade with the largest score.**

```text
Input       Output
2           0.665241 0.244728 0.090031 0
2 3         0.063379 0.468311 0.468311 1
2 1 0       0.268941 0.731059 1
1 3 3
1 2
1000 1001
```

The scores 2, 1, 0 become the powers 7.389, 2.718 and 1. Divided by their sum 11.107 they are 0.665, 0.245 and 0.090.

## Understand The Problem

- Each row is a dance of its own, so the sum runs along the columns of one row.
- Equal scores get equal shares, and then the smallest grade number wins.
- The order of the scores and the order of the shares are the same.

> **Note:** A share is not a promise. A network can give 0.99 to a wrong grade; the shares only say how it divides its trust.

## Coming Up With The Solution

### Example 1: three close scores far from zero

Scores 2001, 2000, 2000. Take 2001 away: 0, -1, -1. The powers are 1, 0.368 and 0.368, with the sum 1.736. The shares are 0.576, 0.212 and 0.212, and grade 0 wins.

**Why this example?** `np.exp(2001)` is infinity in a float, though the shares themselves are quite ordinary numbers.

### Brute force

For each grade, add up the powers of all score differences and take one over the sum. It is safe with a guard, but does `c` sums of `c` numbers in each row.

### Optimal

Dividing top and bottom by the same power of e changes nothing, so any number may be taken from all scores of a row. With the row's largest score, all powers lie between 0 and 1 and one of them is exactly 1. The sum is then from 1 to `c`: never 0 and never infinite. `keepdims=True` lets every row use its own maximum and sum.

## Writing The Solution

Read the input, call `scores_to_shares`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · c) and the extra space is O(n · c).

Common mistake: Cutting the scores at 700 to stop the overflow. The scores 710 and 712 then look equal, and the shares are wrong without any warning.

**Softmax sees only differences, so shift each row until its top is 0.**
