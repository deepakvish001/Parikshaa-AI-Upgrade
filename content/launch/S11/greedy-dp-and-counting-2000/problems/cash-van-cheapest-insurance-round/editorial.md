## Problem

**Choose ATMs with at least `goal` lakh and an order that makes the insurance premium smallest.**

```text
Input   Output
4 5     13
6 10
3 1
2 4
1 9
```

The 3 lakh ATM and then the 2 lakh ATM give 3 + 10 = 13.

## Understand The Problem

- All chosen money is on board from minute 0.
- You may carry more than `goal`, but every lakh is insured.
- The premium is the sum of money times finishing minute.

> **Note:** Choosing and ordering look mixed, but the order follows from the set.

## Coming Up With The Solution

### Example 1: two stops

Take ATMs `(2, 3)` and `(4, 1)`. Serving the first then the second costs `2·3 + 4·4 = 22`. The other way costs `4·1 + 2·4 = 12`. Built from the back: the slow ATM alone costs `3·2 = 6`; putting the quick one in front keeps all 6 lakh on board for 1 minute, so `6 + 6 = 12`.

**Why this example?** It shows the same total computed per stop and per minute on board.

### Brute force

Try every set and order. With 200 ATMs there are far too many.

### Optimal

Swap two neighbours: serving `x` first is better when `a[x]·t[y] > a[y]·t[x]`, so higher money per minute goes first. A front-to-back table needs both money and clock. Go backwards instead: take ATMs from worst ratio to best and put each in front. Its minutes are paid on all money on board, so the extra cost is `t · (m + a)`. Keep `cost[m]` for every amount and answer the smallest with `m ≥ goal`.

## Writing The Solution

Read the input, call `cheapestPremium`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cash-van-cheapest-insurance-ro-run]]

The time complexity is O(n · S), S is the total money and the extra space is O(S).

Common mistake: cutting the amount off at `goal`. Then the extra money rides free.

**If the cost needs the past time, build from the back and pay for what comes after.**
