## Problem

**For many penalties, test every row with a model that has not seen it, without learning all these models.**

```text
Input   Output
1       7.710000000 4.200000000
3 1 1
1
2
3
2 3 7
2
```

The model of all rows misses by -0.75, -1 and 1.75. The hidden misses are larger, -1.8, -1.5 and 4.2, and most of all for the rows at the ends.

## Understand The Problem

- The base takes part in the pull, with `1/n` for every row.
- The penalty stays the same number when a row is hidden, so the two problems fit together exactly.
- The largest miss is asked without its sign.

> **Note:** The rule is exact, not an estimate. It works for every model whose guesses are a fixed matrix times `y` and whose cost is a sum of squares plus a penalty on the weights.

## Coming Up With The Solution

### Example 1: the first row of sample 1

The centred clue is -1, 0, 1 and its squared length is 2. The pull of row 1 is 1/3 + 1 / (2 + 2) = 7/12. Its ordinary miss is -0.75, and -0.75 / (5/12) = -1.8.

**Why this example?** It gives by one division the same number that sample 1 finds by learning again.

### Brute force

Learn `n · L` models. That is 200,000 systems of 100 equations, each built from 1,000 rows.

### Optimal

Hide row `i` and call its guess `g`. Put `g` in place of `y_i`: the model without the row is still best, because the new row costs nothing. So this change of `y_i` by `g - y_i` moves the full model's guess at `i` to `g`, and it moves it by `h` times the change. From this, `y_i - g` is the ordinary miss divided by `1 - h`. One `svd` of the centred table gives misses and pulls for all penalties through products of size `n × r × L`.

## Writing The Solution

Read the input, call `leave_one_out`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d · min(n, d) + n · min(n, d) · L) and the extra space is O(n (d + L)).

Common mistake: Forgetting the `1/n` of the base. The error is small for large tables, so it is easy to miss in a quick test.

**A row that pulls hard hides its own miss; divide by what it does not explain itself.**
