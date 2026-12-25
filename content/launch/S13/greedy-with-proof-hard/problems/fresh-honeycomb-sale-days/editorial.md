## Problem

**Decide how many pieces to sell on each day so that the income is as large as possible.**

```text
Input      Output
4 1        46
3 0 2 1
1 4 1 2
12 9 2 7
```

By price: day 1 sells 1, day 2 sells 2, day 4 sells 2, and day 3 sells 1. The income is 12 + 18 + 14 + 2 = 46.

## Understand The Problem

- A piece is fresh on its own day and `D` more days.
- The shop has a limit for each day, the farm does not have to reach it.
- All prices are known before the season.

> **Note:** Which piece goes to which day is not asked. Only the amounts `s_j` matter for the income.

## Coming Up With The Solution

### Example 1: a dear day and the day after it

Let D = 1, with 1 piece cut on day 1 and 1 on day 2. Day 2 pays 9 and day 3 pays 5, each wants 1. If day 2 takes the freshest piece, day 3 gets nothing: 9. The block test looks at the days 2 to 3: they sell 2 pieces, and 2 were cut on the days 1 to 3. So both sales fit: 14.

**Why this example?** Fixing the pieces too early destroys a good plan.

### Brute force

Remember the best income for every stock by age. The number of stocks explodes.

### Optimal

By Hall's condition, amounts `s` can be served exactly when every block `l..r` sells no more than was cut on the days `l - D .. r`. Such amounts form a polymatroid, so greedy is right: take the days by falling price and sell as much as all blocks around day `d` allow. The room splits into two parts: the smallest `A[r] - S[r]` for `r ≥ d`, and the smallest `S[l-1] - A[l-D-1]` for `l ≤ d`. Two segment trees give both minima and take each sale as an update.

## Writing The Solution

Read the input, call `bestIncome`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fresh-honeycomb-sale-days-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: testing only the blocks that end on day `d`; a later day can already own these pieces.

**Choose amounts, not pairs, and let Hall's condition promise the pairs.**
