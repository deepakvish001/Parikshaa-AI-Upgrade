## Problem

**Find the least expected minutes until a take succeeds, choosing well when to cut.**

```text
Input     Output
4 4 2     6.000000
1 1 100
1 2
2 3
2 4
3 4
```

Without cuts the slow mark 3 makes the average 52 minutes. Cutting there gives a take of 3 minutes that succeeds half the time, so 6.

## Understand The Problem

- Cutting costs `r` minutes and returns to mark 1.
- A spoiled mark forces a cut.
- The goal is the best expected total over all takes.

> **Note:** Paths only go to larger numbers, so one take is handled by a single backward pass.

## Coming Up With The Solution

### Example 1: a trap that sometimes is worth escaping

Mark 1 takes 2 minutes and leads to the end or to mark 2, which takes 30 minutes to reach the end, and r is 4. Never cutting averages 2 + 15 = 17. Cutting at mark 2 spends 2 + 2 = 4 minutes a take with chance one half, so 8.

**Why this example?** It shows that giving up can be cheaper than finishing.

### Brute force

Try every set of cutting marks: 2 to the power 20000 rules is hopeless.

### Optimal

For a fixed rule let one take spend `A` minutes on average and succeed with probability `S`. Takes are independent, so the total is `A/S`. A rule beats a value `X` exactly when `A - S X` is negative. That quantity can be minimised mark by mark from the end: cut if `A - r ≥ S X`. Use the ratio of the chosen rule as the new `X` and repeat until it stops falling. Each round strictly improves, there are finitely many rules, and it usually ends in a few rounds. Carrying `S` as a sum of positive parts keeps it accurate even when success is rare.

## Writing The Solution

Read the input, call `takeMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-film-take-cut-and-restar-run]]

The time complexity is O(k (n + m)), k is the number of rounds, usually below 10 and the extra space is O(n + m).

Common mistake: replacing the cut price with the latest answer again and again, which crawls when success is rare.

**With restarts, minimise a ratio: guess it, minimise `A - S X`, and repeat.**
