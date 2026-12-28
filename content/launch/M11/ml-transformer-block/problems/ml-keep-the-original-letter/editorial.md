## Problem

**Run the same layers with and without adding the input back, and report both results and how much signal is left after each layer.**

```text
Input   Output
1       0.431808 -0.290834
2 1 2   2.360180 -3.623183
1 -2    0.890830 0.520618
0.5 0   3.124770 4.324107
0 0.5
1 1
0 1
```

The first note is about 0.46 and -0.76. After two desks office A has a norm of about 0.52, and office B about 4.32, more than the 2.24 it began with.

## Understand The Problem

- Row 0 of the norms is the office that throws the letter away, row 1 the one that keeps it.
- The norm is over the whole table, not per word.
- The two offices use the same matrices, but after desk 1 their inputs differ.

> **Note:** In training the gradient flows back along the same path, so the added input also keeps the gradient of early layers alive.

## Coming Up With The Solution

### Example 1: one number, weak desks

Take x = 2 and two desks with weight 0.1. Office A: tanh(0.2) = 0.1974, then tanh(0.0197) = 0.0197. Office B: 2 + 0.1974 = 2.1974, then 2.1974 + tanh(0.2197) = 2.4136.

**Why this example?** Two weak desks already leave a hundredth in office A, while office B lost nothing.

### Brute force

Loops over desks, words, outputs and inputs. That is the definition itself, but Python runs every product alone.

### Optimal

Walk over the desks once with two tables. At each desk multiply by its matrix, apply tanh, and in office B add the table that came in. Take the root of the sum of squares after each step. The desks cannot be done at once, because each needs the result before it; the words can.

## Writing The Solution

Read the input, call `two_stacks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L T d^2) and the extra space is O(T d).

Common mistake: Writing `b += ...` while `b` is still the input array. The input changes, and so does everything that also starts from it.

**x + f(x): the note is added, the letter stays.**
