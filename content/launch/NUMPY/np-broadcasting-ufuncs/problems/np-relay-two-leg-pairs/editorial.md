## Problem

**Find the fastest ordered team of two different runners, and count the teams inside the mark.**

```text
Input      Output
1          23 0 2 4
3 27
10 12 11
17 15 13
```

Runner 0 first and runner 2 second takes `10 + 13 = 23`, the smallest off the diagonal. Without the diagonal, the times `25`, `23`, `25` and `26` are the four teams at most `27`.

## Understand The Problem

- The pair is ordered: `i` then `j` and `j` then `i` are two teams with different times.
- A runner cannot take both legs, even when that would be fastest.

> **Note:** ties are broken by the smallest `i`, then `j`, which is row order.

## Coming Up With The Solution

### Example 1: one star runner

Take `first = 1 7` and `second = 2 8`. The table is `3 9` and `9 15`. The diagonal cells `3` and `15` are one runner twice. What is left is `9` and `9`, so the answer is `9` with `i = 0`, `j = 1`.

**Why this example?** the smallest cell of the table was not a legal team.

### Brute force

Two loops over all `i` and `j`, skipping `i == j`. It is correct, but `n = 600` means 360000 Python steps for one squad.

### Optimal

Every ufunc with two inputs has `outer`, which applies it to each pair. So `np.add.outer` gives the whole table. Write a huge value on the diagonal; then `argmin` returns the first smallest cell in row order, which is exactly the tie rule, and `divmod` by `n` turns it into `i` and `j`. The huge value is above any mark, so counting `table <= mark` needs no other care.

## Writing The Solution

Read the input, call `relay_pair`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * n) and the extra space is O(n * n).

Common mistake: looking only at one triangle of the table, as if the pair had no order.

**`outer` makes the table of all pairs; then remove the pairs the story forbids.**
