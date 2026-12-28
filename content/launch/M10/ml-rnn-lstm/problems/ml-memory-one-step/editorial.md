## Problem

**Make the new state of every announcement from its new word and its old state.**

```text
Input         Output
1             0.761594 -0.664037
1 3 2
1.0 0.0 0.0
0.5 0.0
0.5 -1.0
2.0 0.0
0.0 1.0
1.0 0.2
0.4 0.0
0.0 0.1
```

The three parts add up to 1 and -0.8, and tanh presses these sums to 0.761594 and -0.664037.

## Understand The Problem

- `x` is what is heard now; `h` is what is remembered from before.
- Row `i` of the answer uses only row `i` of `x` and of `h`.
- The bias `b` is the same for every row.

> **Note:** Without the old state's part, the cell would be a normal layer that forgets everything between two words.

## Coming Up With The Solution

### Example 1: a state of two numbers

Let the word be 1, `W` = (0.2, 0), the old state (1, 0), `U` with rows (0.3, 0.5) and (0, 0), and no bias. The word gives (0.2, 0). The old state picks the first row of `U`: (0.3, 0.5). The sums are 0.5 and 0.5, and tanh gives 0.4621 twice.

**Why this example?** The old state has a 1 in its first place, so you can see that it picks a row of `U` and not a column.

### Brute force

Take each announcement and each place of the new state, and add the `d + k` products and the bias in loops. It is correct but slow in Python.

### Optimal

`x @ W` has shape `(n, k)`, and so has `h @ U`. Add them and `b`, which joins every row by broadcasting. Then use tanh once on the whole table. No loop over the rows is needed.

## Writing The Solution

Read the input, call `remember_step`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n k (d + k)) and the extra space is O(n k).

Common mistake: Writing `U @ h` or turning `U` over. It is square, so the program may run and give wrong numbers without an error.

**New state = tanh of word part plus memory part plus bias.**
