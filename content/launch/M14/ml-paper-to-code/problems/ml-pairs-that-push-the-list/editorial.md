## Problem

**Turn the wish for a better NDCG into a push and a bend for every row, and let given trees move the scores.**

```text
Input           Output
1               -0.22132220 0.18852888 0.03279332
1 2 1 5 1 1 1   0.11066110 0.09426444 0.05245623
3               -0.19927069 0.19300446
0 2 1           0.65900180 1.00000000
0 0 0
0 1 1
```

The worst row stands first only because of the tie. Both better rows push it down, their leaf gains 0.1930 and its own loses 0.1993, and the list is in order.

## Understand The Problem

- Everything about ranks stays inside a query; only the leaves add up rows of different queries.
- A pair outside the top k on both sides has no swap value, but a good row below k is still pulled towards it.
- Pushes of a query always add up to 0.

> **Note:** The change of NDCG is a plain number here. Nobody takes its slope; it only says how much a pair matters.

## Coming Up With The Solution

### Example 1: grades 1 and 0 in the wrong order

The scores are 0 for the good row and 1 for the bad one, sigma 1. Z is 1 and the swap is worth 1 - 0.6309 = 0.3691. p is 1 / (1 + e^-1) = 0.7311, so the push is 0.2698 and the bend 0.7311 · 0.2689 · 0.3691 = 0.0726.

**Why this example?** With one pair you can check the sign, the swap and the bend one by one.

### Brute force

Two loops over the rows of a query. A list of 1000 rows has a million ordered pairs, and ten such lists take Python many seconds.

### Optimal

Sort once, then write the discounts back to the places the rows came from. For each grade take its rows against all rows of lower grades, and build one table of swap values and one of p. The push table read along rows gives what a row wins, read along columns what it loses. Bends are added in both directions. Add up the leaves over all queries, divide, move the scores, and start the next round from a new sort.

## Writing The Solution

Read the input, call `boost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rounds · sum of size^2), in whole tables and the extra space is O(size^2) for the largest query.

Common mistake: Using the sorted order as ranks. For lists where the two happen to be equal, such as a simple swap, all looks right.

**A pair says which way, the swap says how much it matters.**
