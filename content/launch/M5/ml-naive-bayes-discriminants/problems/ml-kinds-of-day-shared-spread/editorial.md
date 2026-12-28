## Problem

**Learn one linear score for each kind of day from labelled readings and use it on new days.**

```text
Input       Output
1           0.600000 -1.516291
5 1 2 2     2.400000 -10.110826
1           1 0
3
6
8
10
0 0 1 1 1
5
4
```

The centres are 2 and 8 and S is 10/3. So the weights are 0.6 and 2.4. At 5 the scores are 1.48 and 1.89, and kind 1 wins because it is more common.

## Understand The Problem

- `W` has one row for each kind and one column for each reading.
- `n - K` stands below the sum, not `n`.
- A tie goes to the smallest kind.

> **Note:** A kind with a single day adds nothing to `S`, but it still has a centre and gets a rule.

## Coming Up With The Solution

### Example 1: two kinds, one reading

Kind 0 has days 1 and 3, kind 1 has 5 and 7. The centres are 2 and 6, the left-overs give 2 + 2 = 4, and S = 4 / (4 - 2) = 2. The weights are 1 and 3, the biases -1 and -9 plus log(1/2). Both scores meet at 4, half way.

**Why this example?** With equal shares the border sits exactly in the middle, so any shift you see later comes from the shares.

### Brute force

Loop over all days and all pairs of readings, then solve again for each kind. The answer is right, but in Python 40,000 days take far longer than one matrix product.

### Optimal

`centre[kind]` repeats the right centre for each row. Subtract it, and `R.T @ R / (n - K)` is the shared matrix. Solve once with all centres on the right side. Multiply weights and centres row by row for the bias and add the log of the shares.

## Writing The Solution

Read the input, call `day_rules`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d^2 + d^3 + m · K · d) and the extra space is O(n · d).

Common mistake: Taking the covariance of all days together. It holds the distance between the kinds too, so the weights come out too small.

**One centre per class, one spread for all, and the border is a straight line.**
