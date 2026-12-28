## Problem

**Fill the table of slopes of all outputs for all inputs, going forward with twins or back with the ledger, whichever needs fewer passes.**

```text
Input     Output
2         forward 1
1 3 5     3.000000
leaf 2    4.000000
leaf 3    7.000000
mul 0 1   reverse 1
pow 0 2   6.000000 3.000000 2.000000
add 2 3
2 3 4
3 1 5
leaf 1
leaf 2
leaf 3
mul 0 1
mul 3 2
4
```

One input against three outputs means one forward pass. With rate 1 on x = 2 the outputs get the rates 3, 4 and 3 + 4 = 7.

## Understand The Problem

- A constant leaf has rate 0 and no column, but it does change the other rates.
- A row belongs to an output, a column to an input.
- An output that is itself an input has a single 1 in its row.

> **Note:** Training has a million inputs and one loss, so it goes back. Forward fits a curve with one input and many outputs, and it keeps no ledger at all.

## Coming Up With The Solution

### Example 1: a product and its square

Let x1 = 3 and x2 = 2, p = x1 * x2, y = p squared. Move only x1: p is 6 with rate 1 * 2 + 3 * 0 = 2, and y is 36 with rate 2 * 6 * 2 = 24. Move only x2: p has rate 3 and y has rate 36.

**Why this example?** The same values are worked out twice and only the rates differ, which shows what a second pass costs.

### Brute force

Give each node a list with one slope for each input. That is right, but every operation then costs `n` steps, also when there is only one output.

### Optimal

A twin follows the rules of school calculus: rates add in a sum, a product takes each rate times the other value, and `pow`, `tanh` and `exp` multiply the rate by their local slope. A pass with rate 1 on input `j` gives column `j`. If `m` is smaller, run `Entry` once and settle each output, with all nodes wiped in between.

## Writing The Solution

Read the input, call `slope_table`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k * min(n, m)) and the extra space is O(k + n * m).

Common mistake: Wiping only the inputs. The slopes on the middle nodes stay and are pushed down once more in the next row.

**Forward asks what one input does to everything, reverse asks what everything does to one output.**
