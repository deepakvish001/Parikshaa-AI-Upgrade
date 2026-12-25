## Problem

**Count pairs of days where the earlier one is more than `d` above the later one.**

```text
Input         Output
6 2           7
9 4 7 5 8 1
```

For the days `9 4 7 5 8 1` with `d` = 2 there are 7 such pairs.

## Understand The Problem

- The earlier day must come first; the order matters.
- The difference must be strictly larger than `d`.
- Values can repeat.

> **Note:** With 10^5 falling days there can be about 5 billion pairs.

## Coming Up With The Solution

### Example 1: a fall, a rise and a fall

Take `5 2 6 1` with `d` = 2. Day 2 has value 2, and the earlier 5 is above 2 + 2 = 4, so one fall. Day 3 has value 6 and nothing earlier is above 8. Day 4 has value 1, and both 5 and 6 are above 3, so two falls. The total is 3.

**Why this example?** It shows that a fall can jump over days in between and that the limit moves with each later value.

### Brute force

Check all pairs. For 10^5 days this is about 5 billion checks, far too slow.

### Optimal

Look at one later day `j`. It pairs with every earlier day whose value is above `a[j] + d`. So walk the days in order and keep a tally of the values seen so far. A Fenwick tree over the values 0 to 10^6 tells how many seen values are at most `x`, and adds one value, both in about 20 steps. The number above `x` is the number seen minus that count. Add it to the answer, then insert the value of today. Insert only after counting, so a day never pairs with itself. The sum needs 64 bits.

## Writing The Solution

Read the input, call `bigFalls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:app-downloads-big-fall-pairs-run]]

The time complexity is O(n log V), V = 10^6 and the extra space is O(V).

Common mistake: asking for values up to `a[j] + d - 1`, which counts a difference of exactly `d`.

**Counting earlier items above a limit is a job for a tally that answers prefix counts.**
