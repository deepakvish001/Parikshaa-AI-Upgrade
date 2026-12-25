## Problem

**Find the smallest daily batch so that no day runs short, when a samosa lasts s days.**

```text
Input       Output
5 2         4
1 4 7 0 2
```

With c = 4 the shelf holds 3 old samosas on day 2 and day 3, and every demand is met. With c = 3, day 3 wants 7 but only 4 are on the shelf.

## Understand The Problem

- Every morning the same c is added, even on quiet days.
- A samosa fried on day j can be sold on day i only if i - j < s.
- Selling the oldest first wastes the least, so there is no choice to make.

> **Note:** A bigger batch never hurts, so the answers that work form one unbroken range.

## Coming Up With The Solution

### Example 1: stock carried to a busy day

Take s = 2 and demand 0, 5, 3 with c = 3. Day 1 sells nothing. Day 2 has 6 on the shelf and sells 5, leaving 1 of day 2. Day 3 has that 1 and 3 new: 4 for a demand of 3. So c = 3 works. With c = 2 day 2 has only 4, so it fails.

**Why this example?** Day 2 needs the samosas left from day 1, and they are still fresh.

### Brute force

Try c = 0, 1, 2, ... and keep every batch with its day. The answer can be 10 million, and each try costs up to n times s.

### Optimal

Binary search on c from 0 to the largest demand, which always works. To test a c, number the samosas in the order they are fried: after day i the numbers go up to i·c. Selling oldest first means the sold ones are always a front part, so one pointer is enough. On day i, samosas numbered up to (i - s)·c are stale, so move the pointer at least there, then add d[i]. If it passes i·c, the shelf ran short. Each test is O(n).

## Writing The Solution

Read the input, call `smallestBatch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:night-canteen-samosa-shelf-lif-run]]

The time complexity is O(n log D), D is the largest demand and the extra space is O(n).

Common mistake: asking every s days of demand to fit in s batches, and forgetting that samosas fried earlier are still fresh at the start of those days.

**Oldest-first stock is just two counters on a number line.**
