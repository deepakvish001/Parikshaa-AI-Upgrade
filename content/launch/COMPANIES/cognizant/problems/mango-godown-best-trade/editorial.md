## Problem

**Find the largest profit from one buy and one sale that are at least d days apart, with rent for every day.**

```text
Input          Output
6 2 1          5
5 2 9 4 8 11
```

Buying on day 2 for 2 and selling on day 6 for 11 costs 4 days of rent, so the profit is 5. Buying on day 4 for 4 and selling on day 6 for 11 costs 2 days of rent, so the profit is also 5. No allowed trade does better.

## Understand The Problem

- A trade is allowed only when `j - i ≥ d`.
- The rent counts the days between the two, not the days of the whole list.
- Not trading is allowed, so the answer is never negative.

> **Note:** The cheapest price is not always the best buy. An old cheap day has paid more rent.

## Coming Up With The Solution

### Example 1: an old cheap day and a newer one

Take prices 10, 40, 30, 90 with d = 1 and rent 15. Buying for 10 on day 1 and selling on day 4 gives 90 - 10 - 45 = 35. Buying for 30 on day 3 and selling on day 4 gives 90 - 30 - 15 = 45, which is the answer.

**Why this example?** The dearer buy wins, so the rent must be part of the choice of the buying day.

### Brute force

Try every pair of days that are far enough apart. With 100000 days this is about 5 billion pairs.

### Optimal

Write the profit as `(price[j] - c × j) - (price[i] - c × i)`. For each selling day `j`, the first bracket is fixed, so we need the smallest second bracket among days up to `j - d`. As `j` grows by one, exactly one new day becomes allowed. Add it to the smallest value and test the sale.

## Writing The Solution

Read the input, call `bestProfit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mango-godown-best-trade-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: keeping the cheapest price of all earlier days. That sells an unripe crate and also forgets the rent.

**Split a pair formula into a part for i and a part for j.**
