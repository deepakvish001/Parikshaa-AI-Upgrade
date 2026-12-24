## Problem

**For each tower, find the quickest signal that has crossed an even number of links.**

```text
Input   Output
3 3     0 13 6
1 2 2
2 3 4
1 3 9
```

Tower 3 is reached by 1, 2, 3 in 6. Tower 2 is next to tower 1, so it needs a second link: 1, 3, 2 takes 13.

## Understand The Problem

- Links are two-way edges with a time.
- Only the parity of the number of links matters, not the number.
- A walk may repeat towers and links.

> **Note:** The best even time can be much larger than the best time. So one label per tower is not enough.

## Coming Up With The Solution

### Example 1: a triangle hanging off a short line

Take links 1-2, 2-3, 3-4 and 4-2, all of time 1. Tower 2 is one link away, which is odd. Going 1, 2, 3, 4, 2 uses four links and takes 4. So tower 2 gets 4, while tower 3 gets 2.

**Why this example?** It shows that an odd cycle somewhere can turn an odd walk into an even one.

### Brute force

Keep an even and an odd time for every tower and apply all links until nothing changes. On a line of 30000 towers listed backwards this takes about 900 million steps.

### Optimal

Split each tower into an even copy and an odd copy. A link from `u` to `v` leads from the even copy of `u` to the odd copy of `v`, and from the odd copy to the even one. All times are positive, so Dijkstra from the even copy of tower 1 gives every answer. Skip stale entries of the queue.

## Writing The Solution

Read the input, call `evenDelays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:signal-even-number-of-links-run]]

The time complexity is O((n + m) log(n + m)) and the extra space is O(n + m).

Common mistake: keeping one best time per tower and checking its parity afterwards.

**A condition on the number of edges becomes a second copy of the graph.**
