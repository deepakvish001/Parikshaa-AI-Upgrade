## Problem

**For each free-bay event, say which waiting bus has the highest grime plus waiting time.**

```text
Input   Output
7       2 1 3 0
1 5
2 9
8 12
9 0
10 0
11 0
12 0
```

Bus 2 has the highest score at minute 9. At minute 10 buses 1 and 3 are level, so the smaller number wins. Bus 3 follows, and the last event finds no bus.

## Understand The Problem

- `g[i] > 0` is an arrival and `g[i] = 0` is a free bay.
- The score of a bus changes every minute.
- An answer of 0 means the bay stays idle.

> **Note:** The score at minute `T` is `g + (T - arrival)`, which can be written as `(g - arrival) + T`.

## Coming Up With The Solution

### Example 1: a clean bus that has waited long

A bus with grime 2 arrives at minute 1 and a bus with grime 8 at minute 10. The bay is free at minute 10. The first score is 2 + 9 = 11 and the second is 8, so bus 1 is washed although it is cleaner.

**Why this example?** It shows that grime alone does not decide, and that the waiting part matters.

### Brute force

Keep all waiting buses in a list and compute every score at each free-bay event. With 50000 buses waiting and 50000 events this is about 2.5 billion steps.

### Optimal

`T` is the same for every bus at one moment, so the best bus is the one with the largest `g - arrival`, a number fixed on arrival. Put `(arrival - g, number)` into a min-heap. An arrival pushes one item and a free bay pops the smallest. Each step costs O(log q).

## Writing The Solution

Read the input, call `washOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:depot-wash-bay-waiting-grime-run]]

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: putting raw grime into the heap, or trying to update every score each minute.

**When all priorities grow equally, compare the part that does not change.**
