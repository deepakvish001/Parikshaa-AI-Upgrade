## Problem

**Split `L` feet into pieces of at most `m` feet so that the sum of prices minus `c` per snip is the largest.**

```text
Input   Output
5 3 2   14
2 7 9
```

Pieces of 2 and 3 feet sell for 16 and need one snip of 2 rupees, so 14 remain. More pieces bring more snips.

## Understand The Problem

- The pieces must use the whole string.
- With `t` pieces there are `t - 1` snips.
- The answer can be negative when small pieces are forced.

> **Note:** When `m` is smaller than `L`, at least one snip cannot be avoided.

## Coming Up With The Solution

### Example 1: 4 feet, pieces up to 2 feet, fee 3

Prices are 5 and 9. One foot gives 5. Two feet give 9 whole, or 5 - 3 + 5 = 7, so 9. Three feet give 5 - 3 + 9 = 11 or 9 - 3 + 5 = 11. Four feet give 5 - 3 + 11 = 13 or 9 - 3 + 9 = 15, so the answer is 15.

**Why this example?** Two pieces of 2 feet pay only one snip, which beats all other ways.

### Brute force

Try every way to choose the pieces from left to right. A string of 3000 feet has far more than 10^100 ways.

### Optimal

The first piece has some length `k`. If `k` is the whole string, the money is `price[k]`. Otherwise it is `price[k]`, minus one snip, plus the best for the remaining `len - k` feet. Compute `best` for every length from 1 upwards and take the largest choice each time. Start `top` from a very small value, since all choices can be negative.

## Writing The Solution

Read the input, call `bestProfit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:marigold-string-with-snip-fee-run]]

The time complexity is O(L · m) and the extra space is O(L).

Common mistake: finding the best cut without fees and subtracting the snips afterwards. A cut with fewer pieces may be better.

**A cost per cut belongs inside the choice, not after it.**
