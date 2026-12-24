## Problem

**Find the fewest coins to go from island 1 to island n.**

```text
Input   Output
6 6     1
1 2
3 2
3 4
4 6
5 1
6 5
```

The way through islands 2, 3 and 4 goes against the flow only once. The way through island 5 goes against it twice, although it uses fewer channels.

## Understand The Problem

- With the flow is free, against the flow costs 1.
- Channels are not limited: you may use each one many times.
- `-1` happens only when no chain of channels joins the two islands, whatever the direction.

> **Note:** Only coins count. A very long free trip is better than a short paid one.

## Coming Up With The Solution

### Example 1: two ways to the same island

Take channels 1 to 2, 3 to 2 and 3 to 1. From island 1 you can reach 2 for free. Island 3 costs 1 coin, straight against the channel from 3 to 1.

**Why this example?** It has one free move and one paid move from the start, so you see which goes first.

### Brute force

Go over all channels again and again, lowering costs, until nothing changes. A river of 50000 islands needs about 50000 passes over 100000 moves.

### Optimal

Think of each channel as two moves, `a` to `b` with cost 0 and `b` to `a` with cost 1. Keep a deque. Take the front island and try its moves. When a cost gets lower, put the island at the front for a free move and at the back for a paid one. The deque stays in order of cost, so the work is linear.

## Writing The Solution

Read the input, call `fewestCoins`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:river-boats-coins-against-the-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: using a plain queue. It finds the fewest channels, and the first cost seen for an island may not be the smallest.

**With costs 0 and 1, a deque replaces a priority queue.**
