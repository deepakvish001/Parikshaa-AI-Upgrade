## Problem

**Make balanced soft codes for two views, let the other views predict them, and find the loss and its gradient for the prototypes.**

```text
Input               Output
1                   0.65695024 0.34304976
2 2 2 2 0.5 0.5 1   0.66444199
3 4                 -0.12147168 -0.26647665
0 2                 0.12147168 0.26647665
4 3
0 1
2 0
0 5
```

One round on the table of view 1 gives photo 1 the code 0.65695 and 0.34305. View 2 predicts that code and view 1 predicts the code of view 2; the mean of both losses is 0.66444199. The two gradient rows are opposite, because prediction and code both add up to 1.

## Understand The Problem

- Prototypes are scaled first and photos last, so a code always adds up to 1.
- Views after the second only predict; they get no code.
- The gradient treats the codes as given numbers.

> **Note:** Without equal shares, the easy way out is to put every photo on one prototype: the loss is then near 0 and nothing is learnt. The scaling closes that way.

## Coming Up With The Solution

### Example 1: a two by two table

Take the table 4, 1 / 2, 1 with 2 photos and 2 prototypes. The columns add up to 6 and 2; scaling both to 1/2 gives 1/3, 1/4 / 1/6, 1/4. The rows add up to 7/12 and 5/12; scaling to 1/2 and then times 2 gives the codes 4/7, 3/7 and 2/5, 3/5.

**Why this example?** Photo 2 scored prototype 1 higher, yet its code prefers prototype 2, because photo 1 wants the first one more.

### Brute force

Loop over views, photos, prototypes and feature numbers. The largest batch needs about 46 million multiplications for the scores alone, too many for plain Python.

### Optimal

Keep log Q. Scaling a column to 1/K subtracts its log-sum-exp and log K; a row works the same with B. The scores are one matrix product a view. The slope of the loss for a score is (p - Q) over tau; its transpose times the unit features gives the gradient. Divide by 2(V - 1)B at the end.

## Writing The Solution

Read the input, call `swapped_loss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(V * B * K * D + T * B * K) and the extra space is O(V * B * K).

Common mistake: Computing `exp(score / eps)` directly. At 0.001 the exponent reaches 1000: infinity over infinity is not a number. Subtracting only the largest entry of the table can still leave columns that are all 0.

**Balance in logs, swap the codes, and hold them still while you differentiate.**
