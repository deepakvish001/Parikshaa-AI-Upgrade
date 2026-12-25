## Problem

**Find the first day by whose end at most k roads are lifelines, while one road is added per day.**

```text
Input     Output
5 4 2 1   2
1 2
2 3
3 4
4 5
1 3
3 5
```

A line of 5 villages has 4 lifelines. Each planned road closes a loop over two of them, so the count goes 4, 2, 0 and first drops to 1 or less on day 2.

## Understand The Problem

- A lifeline is a road whose closing splits the map.
- The old roads connect everything, so a planned road can only remove lifelines, never add one.
- The answer `0` is about the map before day 1.

> **Note:** The planned roads are roads too, but none of them can ever be a lifeline, because its two ends were already connected.

## Coming Up With The Solution

### Example 1: two roads that cover one part twice

Take a line 1-2-3-4 and k = 0. Day 1 adds 1-3: the lifelines 1-2 and 2-3 vanish and 1 is left. Day 2 adds 1-2: that part has no lifeline, so nothing changes. Day 3 adds 2-4: the lifeline 3-4 vanishes, and the answer is 3.

**Why this example?** It shows that a lifeline must be removed once only, even when many planned roads pass over it.

### Brute force

Recount all lifelines after every day by closing each road and searching. With 30000 days this is far beyond any limit.

### Optimal

Search the old map once and mark the lifelines with low-link values. In the search tree, a planned road `u v` makes a loop with the tree path from `u` to `v`, so exactly the lifelines on that path disappear. Keep union-find groups of villages that no lifeline separates, each named by its highest village. While the two groups differ, take the deeper one, merge it into its parent and lower the count. Every merge happens once, so all days together cost almost linear time. Binary search over the days with a fresh search each time also works, but costs more.

## Writing The Solution

Read the input, call `fewLifelinesDay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:first-day-with-few-lifeline-ro-run]]

The time complexity is O(n + m + q · α(n)) and the extra space is O(n + m).

Common mistake: walking the path one village at a time for each planned road. On a long line that is hundreds of millions of steps.

**When edges only arrive, each bridge dies once, so pay for it once.**
