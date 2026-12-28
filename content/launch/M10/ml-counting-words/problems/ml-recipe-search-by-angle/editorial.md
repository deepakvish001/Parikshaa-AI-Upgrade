## Problem

**For every question find the recipes whose weight rows point most nearly the same way.**

```text
Input     Output
1         2 1.000000 1 0.707107
3 3 1 2
2 1 0
0 1 1
0 0 3
0 0 1
```

The question is word 2 alone. Recipe 2 holds nothing else, so the angle is 0 and the match 1; recipe 1 spends half of itself on word 1.

## Understand The Problem

- The rarity comes from the recipes only; the question borrows it.
- $\ln(1 + c)$ grows slowly: the tenth "salt" says less than the first.
- A row of zeros has no direction, so its match is set to 0.

> **Note:** Rarity never becomes 0 here, because $N + 1$ is always larger than $n_w + 0.5$. A word that is everywhere only gets a very small weight.

## Coming Up With The Solution

### Example 1: two weights

Take the unit question (0.6, 0.8) and the recipes (3, 4), (1, 0) and (0, 2). Their lengths are 5, 1 and 2, so as units they are (0.6, 0.8), (1, 0) and (0, 1). The matches are 0.36 + 0.64 = 1, then 0.6, then 0.8. The order is 0, 2, 1.

**Why this example?** The first recipe wins by its direction and not because it is long.

### Brute force

For each question and recipe walk over all words and build three sums. With 1500 recipes, 100 questions and 120 words that is 18 million steps in plain Python, each with logs.

### Optimal

Count the holders of each word with `recipes > 0`, make the rarity once, and weigh both tables with it. Divide every row by its length, with 1 in place of a length of 0. Then one matrix product holds all matches. A stable sort of the negative rounded matches keeps the smaller number first among equals.

## Writing The Solution

Read the input, call `search_book`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(Q · N · V + Q · N log N) and the extra space is O((N + Q) · V + Q · N).

Common mistake: Forgetting the rarity in the question. One-word questions still come out right, so small tests do not show it.

**Weigh rare words up, cut every row to length 1, and search becomes one product.**
