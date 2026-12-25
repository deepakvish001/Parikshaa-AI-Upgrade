## Problem

**Add all numbers from lo to hi whose digit sum is divisible by m, modulo 1000000007.**

```text
Input    Output
3 30 5   89
```

Between 3 and 30, the digit sum is divisible by 5 only for 5, 14, 19, 23 and 28. Their sum is 89.

## Understand The Problem

- We need a sum of numbers, not only how many there are.
- `upto(N)` is the answer for tickets 0 to N, so the range is `upto(hi) - upto(lo - 1)`.
- The difference can be negative after the modulo, so fix it.

> **Note:** Every number up to 10^18 has at most 19 digits, and a digit sum at most 162.

## Coming Up With The Solution

### Example 1: all tickets below 30

Take N = 30 and m = 3. The first digit 0 gives endings 0 to 9, winners 0, 3, 6, 9 with sum 18. The first digit 1 gives 12, 15, 18, with front part 10 per ticket: 3 tickets, total 45. The first digit 2 gives 21, 24, 27, total 72. Finally 30 itself wins.

**Why this example?** It shows that each block needs both the number of endings and their sum.

### Brute force

Test every number in the range. With 10^18 numbers this is impossible.

### Optimal

Let `count[r][t]` be the number of ways to write r free digits with digit sum t modulo m, and `value[r][t]` the total value of those endings. Adding a first digit d to r-1 digits adds `d*10^(r-1)` to each ending. Then walk along the digits of N. For every smaller digit, the block is `front*10^r*count + value`. At the end, add N itself if it wins.

## Writing The Solution

Read the input, call `prizeTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lottery-prize-total-winning-nu-run]]

The time complexity is O(19 · m · 10) and the extra space is O(19 · m).

Common mistake: counting the winners and forgetting that each one has a different prize.

**When a digit DP must add values, carry the count next to the sum.**
