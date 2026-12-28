## Problem

**Repair the split into heads so that each head sees its own piece of every word.**

```text
Input     Output
1         1.00000000 3.00000000
1 2 2 2   3.00000000 9.00000000
1 2       4.00000000 8.00000000
3 4       8.00000000 16.00000000
```

The words are (1, 2) and (3, 4). Head 0 must hold 1 and 3, one number from each word, and head 1 holds 2 and 4.

## Understand The Problem

- Row `s` of a head's table may use word `s` and no other row.
- Each head owns `r` neighbouring numbers of a word.
- The scale uses `r`, the length of a piece.

> **Note:** The wrong and the right array have the same shape. Only a test that looks at the values, or that changes one word, can tell them apart.

## Coming Up With The Solution

### Example 1: counting numbers

Two words, 0 1 2 3 and 4 5 6 7, with two heads. The found program gives head 0 the pieces (0, 1) and (2, 3), both from word 0. It should hold (0, 1) and (4, 5).

**Why this example?** With counting numbers you can read at once which word a value came from.

### Brute force

Loop over recipes, heads and pairs of words and add up the products from the formula. Right, but four loops deep.

### Optimal

Reshape to `(m, n, heads, r)`, which only cuts each word into pieces. Then transpose to `(m, heads, n, r)`; now numbers really change their place. One matrix product gives all the tables.

## Writing The Solution

Read the input, call `head_tables`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m n^2 d) and the extra space is O(m n d + m heads n^2).

Common mistake: Trying shapes until the error goes away. Several wrong orders fit, and one of them is right as long as the batch has one recipe.

**Reshape cuts, transpose moves; to exchange two axes you need the second.**
