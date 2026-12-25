## Problem

**Find the fewest cables that give every span of the ring exactly its number.**

```text
Input       Output
5           6
0 3 1 4 2
```

The need rises from 0 to 3 and later from 1 to 4. These six cables cannot be shared, and they also cover every fall.

## Understand The Problem

- A cable is one layer on a run of neighbouring spans, possibly the whole ring.
- Going over is not allowed, so a low span limits what passes it.
- The answer can pass 32 bits.

> **Note:** A closed loop counts as one cable and begins nowhere.

## Coming Up With The Solution

### Example 1: a high ring with a small dent

Take needs 3, 2, 3, 3. The only rise is from 2 to 3, so the rises add to 1. But span 1 needs 3 cables on top of each other, so at least 3 are needed. Three work: two closed loops and one stretch over spans 3, 4 and 1.

**Why this example?** Here the largest need decides, not the rises.

### Brute force

Try all cables in every order and remember the states. The number of states grows like a power of n, so it only works for tiny rings.

### Optimal

Every time the need goes up by d from one span to the next, at least d new cables begin there. So the sum of rises R is needed. The largest need M is also needed, since each cable gives a span at most one layer. Now take k = max(R, M) and give the cables numbers in a circle of size k. Each span takes a window of a[i] numbers in a row. Moving to the next span, drop numbers from the front and add them at the end. This begins only as many cables as the rise. The spare starts, k minus R, turn the window so that it closes up with itself. So k cables are enough.

## Writing The Solution

Read the input, call `fewestCables`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ring-road-spans-fewest-cables-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: cutting the ring at village 1, which pays a cable twice when it passes that village.

**When two lower bounds are clear, try to prove that the larger one is reachable.**
