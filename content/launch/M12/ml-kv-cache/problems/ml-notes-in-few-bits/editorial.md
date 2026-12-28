## Problem

**Compute causal attention from keys and values stored in `b` bits a number, and say how far the outputs moved from the exact ones.**

```text
Input      Output
1          0.000000 0.000000 10.000000 10.000000
2 1 4 1    2.000000 2.000000 7.000000 7.000000
0          1.000000
0
5
7
0 1 9 10
4 4 4 4
```

One bit can only say smallest or largest, so 0, 1, 9, 10 is read back as 0, 0, 10, 10. The numbers 1 and 9 each moved by 1, and that is the largest difference.

## Understand The Problem

- Each key row and each value row has its own minimum and step.
- A token also reads its own row back from the store, not the exact one.
- The difference is taken over all tokens and all `m` numbers, without sign.

> **Note:** The query lives only for one step, so there is nothing to gain by storing it in few bits.

## Coming Up With The Solution

### Example 1: a row of four numbers with two bits

Row 1, 2, 5, 7 has range 6 and three steps of 2, so the levels are 1, 3, 5, 7. The number 2 would lie exactly halfway; the input promises that this never happens. With 2.2 in its place the code is 1 and it is read back as 3.

**Why this example?** It shows that four levels have only three steps between them.

### Brute force

Loop over all pairs of tokens and all numbers of a row. With 2000 tokens that is 2 million pairs, twice, with 20 numbers each: far too slow in plain Python.

### Optimal

Compute the minimum and the step of all rows at once and keep them as columns, so each row uses its own. Then one matrix product gives all scores. Set the places of later tokens to minus infinity, take off the largest score of each row and use `exp`. Do the same with the exact rows and compare.

## Writing The Solution

Read the input, call `few_bit_cache`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 (d + m)) and the extra space is O(n^2).

Common mistake: Dividing by a step of 0. The nan does not stay in its own row: it enters the scores of every later token.

**Give every row its own ruler, and few bits already go a long way.**
