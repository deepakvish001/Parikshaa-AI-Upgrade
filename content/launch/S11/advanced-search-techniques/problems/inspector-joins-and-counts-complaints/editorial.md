## Problem

**For each inspector, find the first day his count from day s reaches need.**

```text
Input       Output
4 3 3       2
1 2 5       2
2 4 1       -1
3 3 7
2 3 1 7
4 4 2 1
1 1 1 100
```

Beats 2 and 3 get 5 complaints on day 1 and 2 more on day 2, so inspector 1 reaches 7 on day 2.

## Understand The Problem

- An event adds `w` to every beat of its range, so a range of beats gets `w` times the overlap.
- Days before `s` do not count.
- The day is -1 if even day `m` is not enough.

> **Note:** Totals only grow, so "is it enough by day d" is false and then true.

## Coming Up With The Solution

### Example 1: a late joiner

One beat, events 10, 3, 3. An inspector joining on day 2 with need 6: the total before day 2 is 10, so he needs a total of 16. It is reached on day 3.

**Why this example?** It shows that the history changes the target and nothing else.

### Brute force

Replay the days for every inspector separately. That is 8000 times 8000 steps, too slow in the slower languages.

### Optimal

Let `F(d)` be the total of the inspector's beats up to day `d`. His count is `F(d) - F(s-1)`, so he waits for `F(d) >= need + F(s-1)`. One first sweep computes `F(s-1)` for everybody. Then binary search all inspectors at once: in a round, each asks about its middle day; the days are replayed once with range add and range sum, using two Fenwick trees; after each day the inspectors of that day are tested. About 13 rounds are enough.

## Writing The Solution

Read the input, call `reachDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:inspector-joins-and-counts-com-run]]

The time complexity is O((m + q) log n log m) and the extra space is O(n + m + q).

Common mistake: forgetting `F(s-1)`, or taking it after day `s` was added.

**Change a late start into a bigger target, then search everybody together.**
