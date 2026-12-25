## Problem

**Among the pairs with total at least T, find the share where Kabir scored more.**

```text
Input        Output
4 2 55       1 2
10 40 60 5
20 50
```

Six of the eight pairs reach 55. Kabir is ahead in three of these six, so the answer is `1 2`.

## Understand The Problem

- One score comes from each list, and every pair has the same chance.
- The news "total at least `T`" removes all other pairs.
- The answer is a fraction of the pairs that remain, not of all `n × m` pairs.

> **Note:** Lists of 50000 give 2500000000 pairs. They cannot be visited one by one.

## Coming Up With The Solution

### Example 1: a tiny scorebook

Take Kabir 1 and 4, Meher 2 and 3, and `T = 6`. The totals are 3, 4, 6 and 7. Only the pairs (4,2) and (4,3) reach 6. Kabir is ahead in both, so the chance is `1 1`. Without the news it was 2 out of 4.

**Why this example?** The same event gets a different chance once you know something.

### Brute force

Try all pairs and keep two counters. It is right, but 2500000000 steps are far too many.

### Optimal

`P(ahead | total) = count(ahead and total) / count(total)`, because the common `n × m` cancels. Sort Meher's scores. For each Kabir score `x`, her scores `y >= T - x` are a suffix, and those with `y < x` among them are a block. Two binary searches give both sizes. Add them over all `x` and reduce by the gcd.

## Writing The Solution

Read the input, call `aheadChance`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-scorebook-first-batter-a-run]]

The time complexity is O((n + m) log m) and the extra space is O(m).

Common mistake: dividing by `n × m`. That gives the chance of both things together, not the chance after the news.

**A condition shrinks the list of cases; count again inside it.**
