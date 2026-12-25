## Problem

**How much money did each field and each crop bring in?**

```text
Input   Output
1       80 50
2 2     50 80
2 3
3 1
10 20
10 20
```

The money per lot is `20 60` for field 1 and `30 20` for field 2. Rows add to `80` and `50`; columns add to `50` and `80`.

## Understand The Problem

- `bags` and `rate` have the same shape, and cell `(i, j)` goes only with cell `(i, j)`.
- The same money is grouped twice: by field and by crop.

> **Note:** the two answers always have the same grand total, a quick check.

## Coming Up With The Solution

### Example 1: two fields, three crops

Field 1 has bags `2 1 0` at rates `5 6 7`, so its lots earn `10 6 0`. Field 2 has bags `0 3 1` at rates `4 2 9`, earning `0 6 9`. Adding along rows gives fields `16 15`. Adding down columns gives crops `10 12 9`.

**Why this example?** the table is not square, so rows and columns cannot be mixed up.

### Brute force

Loop over every cell, multiply once, and add to one field total and one crop total. It is correct, only slower in Python.

### Optimal

`np.einsum` names the axes with letters. Both inputs are `ij`, so matching cells are multiplied. A letter missing after `->` is summed away: `ij,ij->i` sums over crops and leaves one value per field, and `ij,ij->j` sums over fields and leaves one per crop. The same results are `(bags * rate).sum(axis=1)` and `.sum(axis=0)`. A matrix product `bags @ rate.T` would pair field with field, which means something else.

## Writing The Solution

Read the input, call `earnings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(f * c) and the extra space is O(f + c).

Common mistake: writing `ij,ji`, which flips the second table and stops with a shape error when it is not square.

**In `einsum`, keep the letter you want one answer for.**
