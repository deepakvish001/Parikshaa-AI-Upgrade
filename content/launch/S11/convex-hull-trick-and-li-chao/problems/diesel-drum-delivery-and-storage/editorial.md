## Problem

**Choose the days to call the tanker so that fees, diesel and storage cost the least.**

```text
Input        Output
4            476
5 10 20 1
3 30 20 1
4 12 50 2
25 9 100 1
```

Day 1 covers 5, 3 and 4 litres: 20 + 120 + 3 + 8 = 151. Day 4 pays 100 + 225 for itself. The total is 476.

## Understand The Problem

- A call has a fixed fee, so calling often is wasteful.
- Storage is paid per litre for every night it waits.
- A day with no need can still be the best day to buy.

> **Note:** Cheap diesel today may be worth storing for many days, so the best call day can lie far back.

## Coming Up With The Solution

### Example 1: an old call that is still the best

Days need 1 and 100 litres. Day 1 has price 2, day 2 price 9, storage 0 and no fees. All 101 litres are bought on day 1 for 202.

**Why this example?** The price gap stays in favour of the old day, however large the later need is.

### Brute force

Try every set of call days and give each day its cheapest source. That is `2^n` sets. The DP over the last call day is `O(n^2)`, too slow for 30000.

### Optimal

In a best plan each call serves a run of days. Let `D[i]` be the need up to day `i`, `K[j]` the storage sum of the nights before day `j`, and `W[i]` the sum of `need * K`. A call on day `j` for days `j..i` costs `fee[j] + (price[j] - K[j]) (D[i] - D[j-1]) + W[i] - W[j-1]`. Without `W[i]` this is a line in `D[i]` with slope `price[j] - K[j]`. The slopes go up and down, so keep the lines in a Li Chao tree over the values of `D`. If `need[i]` is 0, `dp[i]` may simply stay `dp[i-1]`.

## Writing The Solution

Read the input, call `dieselBill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:diesel-drum-delivery-and-stora-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Using a deque of lines, which needs the slopes to arrive in order, or paying a fee for days that need nothing.

**Split each cost into a part of the call day, a part of the last day, and one product: the product is the line.**
