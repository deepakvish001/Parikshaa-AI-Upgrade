## Problem

**Find the largest profit from buying and selling one crate at a time when every night of holding costs rent and every sale costs a fee.**

```text
Input       Output
5 1 2       4
3 6 2 9 8
```

Buying at 2 and selling at 9 earns 4 after one night of rent and the fee. No other plan earns more.

## Understand The Problem

- `p_i` is the price on day i.
- Rent is charged per night between the buying day and the selling day, the fee once per sale.
- Doing nothing gives 0, so the answer is never negative.

> **Note:** State: the day and whether a crate is held. Transition: wait, buy or sell. Base case: day 1, money 0 without a crate and −p_1 with one.

## Coming Up With The Solution

### Example 1: a small dip in a rising market

Take rent 1, fee 2 and prices 2, 7, 6, 12. After day 1: free 0, held −2. Day 2: free 2, held −3. Day 3: free 2, held −4. Day 4: free = max(2, −5 + 12 − 2) = 5.

**Why this example?** Selling at 7 and buying again, or holding through the dip, both end at 5, and the two states weigh them without any special rule.

### Brute force

Recurse over the days and try acting or waiting. That is about 2 to the power n plans, hopeless for 100000 days.

### Optimal

Only two things matter after a day: the money and whether a crate is held. So keep the best money for each case. A crate from yesterday first pays one night of rent. Then either keep it, or sell it and pay the fee; or from free money, either wait or buy. Two variables carry everything.

## Writing The Solution

Read the input, call `bestProfit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mango-crate-night-rent-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: adding up every rise between two days as its own trade. The fee is then paid again and again.

**Name the situations at the end of a day, and keep one best value for each.**
