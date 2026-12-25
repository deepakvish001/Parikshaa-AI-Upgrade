## Problem

**Answer many questions about the smallest loss between two substations.**

```text
Input   Output
4 6 2   3
1 2 1   2
2 3 1
3 4 1
1 3 5
2 4 5
1 4 9
1 4
4 2
```

The chain 1, 2, 3, 4 loses 1 + 1 + 1 = 3, so the direct line with loss 9 is not used. For 4 to 2 the chain 4, 3, 2 loses 2.

## Understand The Problem

- Lines work in both directions, so the table is the same when you swap the two substations.
- Several lines may join one pair; only the smallest matters.
- A substation reaches itself with loss 0.

> **Note:** With 100 substations there are only 10000 pairs, so it pays to compute all of them once.

## Coming Up With The Solution

### Example 1: one stop helps

Take three substations with lines 1-2 losing 4, 2-3 losing 5 and 1-3 losing 20. The table starts with 20 for the pair 1 and 3. When substation 2 is allowed in the middle, 4 + 5 = 9 replaces 20.

**Why this example?** It shows the single step the whole table is built from.

### Brute force

For every question, spread losses from a over all lines until nothing changes. Each question costs up to n rounds over 2000 lines, and there are 10000 questions, which is far too slow.

### Optimal

Fill d with the direct lines, 0 on the diagonal and a huge number elsewhere. For each substation k in turn, ask for every pair whether going through k is cheaper. After step k the table is right for chains whose middle stops are among the first k substations. After all n steps every chain is covered. That is about a million tiny steps, and then each question is one lookup.

## Writing The Solution

Read the input, call `lossAnswers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:power-line-loss-lookups-run]]

The time complexity is O(n³ + q) and the extra space is O(n²).

Common mistake: putting the k loop inside the other two. Then a pair is decided before the shorter pieces it needs have been found.

**Few nodes and many questions: build the all-pairs table with the middle stop as the outer loop.**
