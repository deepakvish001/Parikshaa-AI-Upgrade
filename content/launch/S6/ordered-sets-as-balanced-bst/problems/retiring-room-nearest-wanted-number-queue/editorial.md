## Problem

**Serve passengers in order and give each the nearest free room to the one he wants, waiting when all are taken.**

```text
Input    Output
3 6      1 2
1 2 10   2 1
2 2 5    3 3
3 1 20   7 1
4 3 4    11 2
5 3 2    12 1
12 3 1
```

With three rooms the first three passengers take 2, 1 and 3. The fourth waits for room 1 at minute 7. The fifth waits to minute 11, when rooms 1 and 2 are both free, and takes 2 as it is closer to 3.

## Understand The Problem

- The queue is strict: a later passenger never gets a room earlier.
- A room is free from the exact minute it is vacated.
- All rooms vacated by the current minute take part in the choice.

> **Note:** Waiting adds up, so the minute can be far larger than any arrival time.

## Coming Up With The Solution

### Example 1: two rooms and a queue

Rooms 2. Passengers (1, 1, 5), (1, 2, 8), (2, 2, 1). The first two take 1 and 2. The third finds no room and waits to minute 6, when only room 1 is free, so he takes 1.

**Why this example?** The wished room is not the one given, because it is still busy at that minute.

### Brute force

Keep the free time of every room and scan all rooms for every passenger. With 50000 rooms and 100000 passengers this is 5 * 10^9 steps.

### Optimal

Keep a clock `now = max(now, t)`. Busy rooms sit in a min-heap by leaving minute. If no room is free, move the clock to the top of the heap. Then pop every room that has ended and add it to the ordered set. The nearest room is the successor or the predecessor of `p`; prefer the predecessor on a tie. Remove it and push it to the heap. Each passenger costs O(log m).

## Writing The Solution

Read the input, call `giveRooms`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:retiring-room-nearest-wanted-n-run]]

The time complexity is O((n + m) log m) and the extra space is O(m).

Common mistake: freeing just one room when the clock jumps. The others that end at the same minute are then missing from the choice.

**A heap says when things become free; an ordered set says which free one is nearest.**
