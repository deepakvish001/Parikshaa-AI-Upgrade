## Problem

**For each question, find the final length of a thread that may take any spool not longer than itself.**

```text
Input        Output
5 3          19
3 1 9 4 20   2
1 5 2        2
3 5 2
1 2 1
```

From 2 the thread takes 1, then 3, then 4, then 9 and ends at 19. The spool of 20 is longer than 19.

## Understand The Problem

- A spool may be tied if `spool <= length`, equal included.
- Taking a spool only makes more spools possible.
- Only the stretch `l..r` counts for that question.

> **Note:** Since taking never hurts, the order does not matter for the final length.

## Coming Up With The Solution

### Example 1: a chain that doubles

Spools 2, 1, 5, 20 with a start of 1. Length 1 fits the spool 1, giving 2. Length 2 fits 1 and 2, so it is 4. Length 4 fits nothing new, because 5 is longer. The answer is 4.

**Why this example?** It shows a round that unlocks the next spool, and a wall that stops everything.

### Brute force

Sort the stretch of every question and take spools from the shortest. That is about 10^10 steps at the limits.

### Optimal

With length `c` every spool of at most `c` can be tied. So set the new length to `x` plus the sum of all spools of the stretch that are at most `c`, and repeat until nothing changes. Why is this fast? Suppose a round reaches `c` and the next one is not the last. Then it adds a spool longer than the length of the round before, so within two rounds the length at least doubles. There are only about 60 rounds. A persistent tree over spool lengths, one version per prefix, answers "sum of values up to `c` in `l..r`" in O(log n).

## Writing The Solution

Read the input, call `threadLengths`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:knotting-spools-onto-weaver-th-run]]

The time complexity is O((n + q · log V) log n), V is the largest length reached and the extra space is O(n log n).

Common mistake: trying only one pass over the small spools, or walking the spools one at a time for every question.

**Jump by whole sums instead of single items; the doubling keeps the number of jumps small.**
