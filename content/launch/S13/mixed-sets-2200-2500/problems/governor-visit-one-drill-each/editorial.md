## Problem

**Choose a run of days so that the gifts of the companies with exactly one drill inside, minus the daily fee, are as large as possible.**

```text
Input     Output
8 2 3     6
7 2
2 3 5 6
6 1
3 8
5 1
7 8
```

The visit from day 3 to day 8 sees one drill of every company. The gifts are 18, the six days cost 12, and 6 is left.

## Understand The Problem

- A drill counts only when all its days are inside the visit.
- Two drills of one company inside the visit give nothing.
- The answer is never below 0, because the governor may stay at home.

> **Note:** The rule "exactly one" means that a longer visit can lose a gift. So growing a good visit step by step does not work.

## Coming Up With The Solution

### Example 1: one company with three drills

Take the drills 4-8, 5-10 and 6-7 and the gift 20. With first day 6 only the end 7 is known, so last days 7 and later pay. With first day 5 the ends are 7 and 10, so days 7 to 9 pay. With first day 4 the ends are 7 and 8, so only day 7 pays.

**Why this example?** The last drill has an end between the two old ones. It changes only the second smallest end, a case that is easy to miss.

### Brute force

Try all pairs of first and last day and count the drills inside. With 60000 days there are 1.8 billion pairs, before any counting.

### Optimal

Fix the first day `L`. For a company, look at its drills that start on `L` or later, and take their two smallest ends `r1 ≤ r2`. The gift comes exactly for last days `r1` to `r2 − 1`. When `L` moves one day left, new drills can only make `r1` or `r2` smaller, so each drill causes at most three changes. Store at each last day the change of the value from the day before. A segment tree with the sum and the best prefix sum of every node gives the best last day for this `L`.

## Writing The Solution

Read the input, call `bestVisit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:governor-visit-one-drill-each-run]]

The time complexity is O((days + n) log days) and the extra space is O(days + n).

Common mistake: keeping only the smallest end. That counts a company with two or more drills inside as if it still paid.

**When a group pays for exactly one, its two smallest ends tell the whole story.**
