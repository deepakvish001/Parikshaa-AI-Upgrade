## Problem

**Bhagwan knows the onion price for `n` days (1 ≤ n ≤ 10^5, each price from 1 to 10^9). He buys once and sells once on a later day. Print the biggest profit, or 0 if no profit is possible. Use one loop that keeps the lowest price so far.**

```text
Input:  6
        30 22 41 18 35 27
Output: 19
```

Here the order of the days matters. The lowest price is 18, and the highest is 41, but 41 comes before 18, so that trade is not allowed. The loop must remember the past in the right way: it only needs the cheapest day seen so far.

## Understand The Problem

**Input.** The first line has `n`, and the starter has already read it. The second line has the `n` prices, day 1 first. You read them yourself, one by one, inside the loop.

- Can `n` be 1? **Yes.** There is no later day to sell on, so the answer is 0.
- Can the prices only fall? **Yes.** Then every trade loses money. Bhagwan simply does not trade, and the answer is 0, never a negative number.
- Can 2 days have the same price? **Yes.** Buying and selling at the same price gives 0 profit.
- Can the profit pass the `int` limit? No. The biggest profit is 10^9 − 1, which fits.

**Output.** One whole number: the biggest profit, or 0.

> **Note:** "Sell on a later day" is the key rule. Day by day, the buy day must come first. So the answer is not just the highest price minus the lowest price.

## Coming Up With The Solution

Think about each day as a possible **sell** day. If Bhagwan sells today at price `p`, his best buy was the cheapest day before today. So the profit for today is `p − low`, where `low` is the lowest price seen before today. The answer is the best of these over all days.

That gives one loop with 2 boxes: `low` (the cheapest price so far) and `best` (the best profit so far). For each price, first check the profit, then update `low`.

**Example 1:** `30 22 41 18 35 27` → `19`

Why this example? It is the first sample, and it has a trap. The lowest price 18 comes after the highest price 41. Selling on day 3 at 41, after buying at 22 on day 2, gives 19. Buying at 18 and selling at 35 gives only 17. "Highest minus lowest" would say 41 − 18 = 23, which needs selling before buying.

**Example 2:** `50 42 42 37` → `0`

Why this example? It is the second sample. The price never goes up. Every possible trade loses money or makes 0, so the answer is 0. Our `best` starts at 0 and nothing beats it.

**Example 3:** `40 10 25 30` → `20`

Why this example? The best buy day is day 2, not day 1. `low` becomes 10 on day 2, and day 4 sells at 30 for a profit of 20. If `low` starts at 0 instead of a big value, no price is ever below 0, so `low` stays 0, and the code prints 40 as if onions were free.

**Example 4:** `7` → `0`

Why this example? Only 1 day. On that day there is no earlier day to buy on. Our `low` starts higher than any price, so `7 − low` is negative, and `best` stays 0.

| Day | Price p | p − low | best | low after |
|---|---|---|---|---|
| 1 | 30 | negative | 0 | 30 |
| 2 | 22 | −8 | 0 | 22 |
| 3 | 41 | 19 | 19 | 22 |
| 4 | 18 | −4 | 19 | 18 |
| 5 | 35 | 17 | 19 | 18 |
| 6 | 27 | 9 | 19 | 18 |

**Observations.**

- The loop checks the profit **before** it updates `low`. So `low` always comes from an earlier day (or the same day, which gives 0 and does no harm).
- `low` must start above every possible price. The prices go up to 10^9, so we use 1000000001.
- `best` starts at 0, which means "do not trade". That is how the answer is never negative.

### Brute force

Try every pair of days: buy on day `a`, sell on a later day `b`.

```text
READ n and the n prices
best ← 0
FOR a FROM 1 TO n:
    FOR b FROM a + 1 TO n:
        IF price[b] − price[a] > best THEN best ← price[b] − price[a]
PRINT best
```

This is the rule word for word, so it is a good check. But it needs about `n × n / 2` rounds: 5 × 10^9 for `n = 10^5`, far too slow. It also needs a list of the prices and a loop inside a loop, which come in later chapters.

### Optimal

```text
READ n
low ← 1000000001, best ← 0
FOR i FROM 1 TO n:
    READ p
    IF p − low > best THEN best ← p − low
    IF p < low THEN low ← p
PRINT best
```

**A wrong turn: highest minus lowest.** It is the first idea for many people. But it ignores the order of the days. For the falling prices `9 7 4 3 1` it says 8, while every real trade loses money. Even keeping "the highest so far" and "the lowest so far" in a loop does not help, because the highest may come from a day before the lowest.

**Another wrong turn: `low` starting at 0.** Then `p < low` is never true, `low` stays 0, and the profit is just the highest price. The start value must be bigger than every price.

> **Note:** A sell day only needs the cheapest **earlier** day. You do not need to remember all the past prices, only their minimum. That is why one box is enough.

## Writing The Solution

Check these before you submit:

- Do you read each price inside the loop, `n` times in all?
- Does `low` start above 10^9, and `best` at 0?
- Do you check the profit before you update `low`?
- Do you compare `p − low` with `best` using `>`?
- Does a falling list print 0, never a negative number?
- Does the first sample print 19, not 23?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `30 22 41 18 35 27`.

[[visual:trade-dry-run]]

| Step | p | low | best |
|---|---|---|---|
| start | – | 1000000001 | 0 |
| day 1 | 30 | 30 | 0 |
| day 2 | 22 | 22 | 0 |
| day 3 | 41 | 22 | 19 |
| day 4 | 18 | 18 | 19 |
| day 5 | 35 | 18 | 19 |
| day 6 | 27 | 18 | 19 |

After the loop `best` is 19, and 19 is printed.

**What is the time complexity?** O(n): one loop with 2 checks per day. The brute force is O(n²).

**What is the space complexity?** O(1): just `low`, `best` and `p`. The prices are never stored.

**Interesting observations.**

- On day 4 the new low 18 does not improve `best` right away. It only helps later days, and here no later day sells high enough. The loop keeps both chances open.
- The same "best ending today" thinking shows up again in `juice-stall-best-streak`, where each day's best block is built from the day before.

**Common mistakes.**

- Highest minus lowest, ignoring the order of the days.
- Starting `low` at 0, so the profit is the highest price.
- Checking only neighbouring days (`p − yesterday`), which misses a buy day further back. For `40 10 25 30` that gives 15, not 20.
- Starting `best` at the first day's profit, which can be negative.
- Storing all the prices when one box is enough.

> **Note:** Always test a list that only falls. It is the quickest way to see if a solution forgets that "no trade" is allowed.

**Related problems.** `second-largest-value` keeps 2 running values in one loop in the same way. `longest-rising-run` also walks the days in order and keeps "the best so far" while it looks at the current stretch.

**Interview follow-up.** What if Bhagwan may buy and sell many times, but holds only one lot at a time? Then he should take every rise: add `p − yesterday` whenever today's price is higher than yesterday's. The loop stays one pass, with a box for yesterday's price.

**Treat each day as the sell day, subtract the lowest earlier price, keep the best of these with `best` starting at 0, and update `low` only after checking the profit.**
