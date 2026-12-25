## Problem

**For every start day, find the first day on which the tubes since the start let at least P pairs talk.**

```text
Input   Output
5 4 2   2 3 4 -1
1 2
2 3
1 2
2 4
```

Start day 1 succeeds on day 2 with 3 pairs. Start days 2 and 3 succeed one day later each. Start day 4 has only tube 4, so it prints -1.

## Understand The Problem

- The window for start `s` is the tubes `s, s+1, ...`.
- Pairs are unordered and use different rooms.
- Success means at least `P`.

> **Note:** A later start has fewer tubes, so its answer is never earlier.

## Coming Up With The Solution

### Example 1: a path with a useless tube

With `P = 3` and tubes 1-2, 3-3, 2-3, 3-4: from day 1 the pairs are 1, 1, 3, so the answer is 3. From day 3 they are 1 and 3, so the answer is 4. Day 2 lies between them, so only days 3 and 4 need checking for it.

**Why this example?** It shows how two solved starts squeeze the answer of the one between.

### Brute force

Start from nothing for every start day and add tubes until there are P pairs. With 66000 days this can be over a billion joins.

### Optimal

Answers only grow with the start. Solve `solve(low, high, first, last)`: starts `low..high`, answers in `first..last`, with the tubes strictly between `high` and `first` already joined. Take the middle start, join its missing tubes before `first`, then add days from `first` until `P` pairs. That is its answer. Recurse on the left with answers up to it, and on the right with answers from it, joining the tubes that are now common. Undo after each use. A union find with union by size and no path compression can undo, and the pair count changes by the product of the two sizes. Each level adds only as many tubes as its ranges are long.

## Writing The Solution

Read the input, call `firstDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:first-day-enough-pairs-can-tal-run]]

The time complexity is O(m log m log n) and the extra space is O(n + m).

Common mistake: sliding a window as if a tube could be taken out of a union find in any order.

**When answers move only one way but deletion is hard, divide and conquer on both ranges.**
