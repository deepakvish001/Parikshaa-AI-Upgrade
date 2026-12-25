## Problem

**For each trip `l..r`, find the first day on which at most `k` of its moves need a lift ride.**

```text
Input   Output
7 5 4   4
1 2     5
4 6     0
3 5     -1
2 3
5 6
1 4 1
2 6 0
3 5 2
5 7 0
```

The moves 1-2, 2-3 and 3-4 become free on the days 1, 4 and 5. Trip 1 may pay once, so two moves must be free. That is day 4.

## Understand The Problem

- A trip has `r - l` moves, each between caves with neighbouring numbers.
- A move that is free once stays free for ever, because tunnels are never closed.
- If `r - l ≤ k`, the answer is day 0.

> **Note:** The number of rides is not the number of groups. A trip can jump between two groups many times.

## Coming Up With The Solution

### Example 1: two groups that alternate

Take 4 caves with the tunnels 1-3, 2-4, 3-4. The moves 1-2, 2-3 and 3-4 all become free on day 3. A trip 1..4 with `k = 2` needs one free move, so the answer is 3, although only two groups are left on day 2.

**Why this example?** It shows that we must look at each move alone.

### Brute force

After each new tunnel, count the rides of each trip again. With 40000 days, 20000 trips and 40000 moves this is hopeless.

### Optimal

First find for each `i` the day `joined[i]` on which the caves `i` and `i + 1` become joined. Use a DSU with union by size and no path compression, and write on each link its day. Climb from both caves, always from the side with the smaller day, until they meet: the last day is the answer. Now a trip asks for the `(r - l - k)`-th smallest number of `joined[l..r-1]`. Version `i` of a persistent segment tree counts the days of the first `i` moves, and the difference of two versions gives the range. Walk down once.

## Writing The Solution

Read the input, call `firstDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:inspector-lift-rides-first-day-run]]

The time complexity is O((n + m + q) log n) and the extra space is O(n log m).

Common mistake: climbing one cave to the root first. Then you see links made after the two caves had already met.

**Turn "when is it cheap enough" into the k-th smallest event time of a range.**
