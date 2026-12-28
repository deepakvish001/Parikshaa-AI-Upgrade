## Problem

**Repair a robot whose estimates should follow the newest trips but hardly move after many trips.**

```text
Input                                          Output
1                                              0 1 0 0 1 0 0 1 1
9 2 0.2 0.5                                    46
7 6
6 6
9 6
8 5
1 4
2 4
1 4
3 5
1 4
0.35 0.15 0.85 0.65 0.15 0.85 0.55 0.65 0.35
0 1 0 1 1 0 0 1 0
```

The coins send trips 2 and 5 to road 1. Road 0 is at 8 when its trips turn slow; shares of 0.5 bring it to 5 and then 3. Road 1 is at 5, so the robot changes road and earns 46 in all.

## Understand The Problem

- Trying a spare road also changes that road's estimate.
- `N` counts the trips of one road, not all trips.
- A tie goes to the lowest road number.

> **Note:** The first trip of a road has `N` equal to 1, so its share is 1 and the start value 0 is forgotten at once.

## Coming Up With The Solution

### Example 1: four good trips and one bad one

One road earns 8, 8, 8, 8 and then 2, with `alpha` 0.5. By the plan the estimate is 8 after four trips, and the fifth has share 0.5, so it falls to 5. The broken program goes 4, 6, 6.67, 7, and gives the fifth trip a share of only 0.2, so it ends at 6.

**Why this example?** One slow trip should be a loud signal, and here you can see the program turn it down.

### Brute force

Keep every result of every road and work the estimate out again from the full list. With 20,000 trips that is up to 200 million steps.

### Optimal

The broken line keeps the smaller of `alpha` and `1/N`. Then the share goes on falling for ever, and the estimate is close to a plain average of the whole past. The plan wants the larger one: a fair average while there are few trips, and a fixed share `alpha` for the newest trip later. One word changes, `min` to `max`.

## Writing The Solution

Read the input, call `drive`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n k) and the extra space is O(n + k).

Common mistake: Using `alpha` from the first trip. Then an estimate has to climb from 0, and a good road tried once still looks poor.

**In a changing world the newest result must never stop counting.**
