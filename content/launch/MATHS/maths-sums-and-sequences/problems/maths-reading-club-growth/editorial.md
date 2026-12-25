## Problem

**Find the first day on which a club that grows by a fixed factor reaches its goal.**

```text
Input    Output
3        3
3 2 20   3
5 1 12   3
1 3 12
```

The first club gets 3, then 6, then 12 new students. The totals are 3, 9 and 21, and 21 is the first total of at least 20.

## Understand The Problem

- `a` is the number of new students on day 1, and `r` is the factor between neighbouring days.
- The goal counts all members so far, not the new ones of one day.
- With `r = 1` the club grows by the same amount each day.

> **Note:** The numbers reach 10^18, so a careless multiplication overflows 64 bits.

## Coming Up With The Solution

### Example 1: a club that triples

Take a = 2, r = 3 and goal 50. The new students are 2, 6, 18, 54. The totals are 2, 8, 26, 80. Day 3 has 26, which is still short, so the answer is day 4.

**Why this example?** The goal lies between two totals, and the last term is larger than all the earlier ones together.

### Brute force

Add day by day. With `r = 1`, `a = 1` and goal 10^18 this takes 10^18 days.

### Optimal

If `r = 1`, the total after `x` days is `a * x`, so the day is `(goal + a - 1) // a`. If `r ≥ 2`, each term is at least twice the last, so under 61 terms pass 10^18. Loop, but first check `term > (goal - total) // r`. If true, the next term is larger than what is missing, so that day is the answer and you need not multiply.

## Writing The Solution

Read the input, call `firstDay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-reading-club-growth-run]]

The time complexity is O(t log goal) and the extra space is O(1).

Common mistake: multiplying first and checking later. The product wraps around and the total becomes wrong.

**Growth by a factor needs few steps, growth by a constant needs a division.**
