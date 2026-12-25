## Problem

**Find the best single deal when the sale must be at least k days after the purchase and storage costs c a day.**

```text
Input           Output
6 2 1           8 4 6
9 4 12 5 6 15
```

The deal from day 4 to day 6 earns 15 - 5 - 2 = 8. The larger price gap from day 2 loses more to rent, so it earns only 7.

## Understand The Problem

- `k` is the smallest allowed distance between the buy day and the sell day.
- The rent is paid for every day of storage, so a long wait can eat the whole gain.
- A profit of 0 or less means no deal, printed as `0 0 0`.

> **Note:** The largest price minus the smallest earlier price is not the answer here, because of the waiting days and the rent.

## Coming Up With The Solution

### Example 1: a short market with a waiting period

Take k = 2, c = 1 and prices 3, 8, 6, 12. The numbers price - c * day are 2, 6, 3, 8. For sell day 3 only day 1 is allowed, giving 3 - 2 = 1. For sell day 4, days 1 and 2 are allowed, the smallest is 2, giving 8 - 2 = 6. The answer is profit 6, from day 1 to day 4.

**Why this example?** Day 2 is allowed late and is worse than day 1, so it shows how the running best works.

### Brute force

Check all pairs of days that are far enough apart. With 100000 days that is about 5 billion pairs, too slow.

### Optimal

Split the profit into a part of the sell day and a part of the buy day: `(price[s] - c*s) - (price[b] - c*b)`. As `s` grows by one, exactly one new buy day, `s - k`, becomes allowed. So keep one running minimum. On equal values keep the newer day, because it means shorter storage. Replace the best deal when the profit is larger, or equal with shorter storage.

## Writing The Solution

Read the input, call `bestDeal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:onion-godown-rent-single-deal-run]]

The time complexity is O(n) and the extra space is O(1) besides the prices.

Common mistake: adding day `s - 1` to the minimum too early, or keeping `c * day` in a 32-bit number.

**Separate what depends on the sell day from what depends on the buy day.**
