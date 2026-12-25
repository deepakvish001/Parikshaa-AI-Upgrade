## Problem

**Where does each bus stand in a queue ordered by two keys?**

```text
Input      Output
1          2 1 3
3
50 90 20
60 30 10
```

Bus 2 has the largest distance, `90`, so it is place 1. Bus 1 follows with `50` and bus 3 with `20`. Read by bus number the places are `2 1 3`.

## Understand The Problem

- The answer is listed by bus number, not by queue place.
- More kilometres means earlier, but an earlier return also means earlier: one key falls, the other rises.

> **Note:** the last tie rule is free, because `lexsort` is stable and keeps equal buses in their old order.

## Coming Up With The Solution

### Example 1: four buses, two of them alike

Take distances `5 8 5 8` and return times `9 4 2 4`. Buses 2 and 4 ran `8` and came back at `4`, so they stand first and second in number order. Buses 1 and 3 ran `5`; bus 3 returned at `2`, so it is third and bus 1 fourth. The queue is `2 4 3 1`, and the places by bus number are `4 1 3 2`.

**Why this example?** the queue and the places are clearly two different lists here.

### Brute force

For each bus, count how many buses have a smaller key `(-km, back, number)`. The count plus one is its place. That is a loop inside a loop, about four million comparisons for 2000 buses.

### Optimal

`np.lexsort((back, -km))` returns the indices in washing order; its last key is the main one, and negating `km` makes larger distances come first. The order says which bus is at each place. To turn it round, make an empty array and assign `places[order] = np.arange(1, n + 1)`. Bus `order[0]` receives `1`, bus `order[1]` receives `2`, and so on.

## Writing The Solution

Read the input, call `queue_places`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: returning `order + 1`, which looks right on small examples where the order happens to be its own reverse.

**A sort gives positions to items; assign through it to give items their positions.**
