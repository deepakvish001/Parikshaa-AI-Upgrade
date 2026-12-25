## Problem

**Find the earliest arrival by timetabled vans, where changing needs sorting and staying does not.**

```text
Input        Output
3 2 1 3 0    80
10 0 1440
30 0 1440
0 0 1440
3 10 100 5
1 2 3
20 50
2 40 15 10
2 3
10
```

Sorted by minute 10, the letter rides the first van through office 2 and arrives at 80.

## Understand The Problem

- The sorting room is a calendar: it turns a start minute into a finish minute, and a later start never finishes earlier.
- Trips of one van keep their order, so the earliest time on board at a stop is the only one worth keeping.
- Office time and on-board time are different things.

> **Note:** Answers can pass `2^31`, so use 64-bit numbers.

## Coming Up With The Solution

### Example 1: why one time per office is not enough

Office 2 takes 500 minutes to sort. A van goes 1, 2, 3, leaves 1 at minute 0 and needs 10 minutes per drive. Staying on board, the letter is at 3 at minute 20. A solution that only remembers "at office 2 at minute 10" would sort again and miss the van.

**Why this example?** The same minute at the same office gives different futures, on board or not.

### Brute force

Walk every trip of every van until nothing improves. A million trips per van make this hopeless.

### Optimal

Make one node for every office and one for every van stop. From an on-board node the letter may get off (same minute, office node) or drive on (next stop node). From an office node, compute when sorting ends by counting working minutes: convert the clock to "working minutes so far", add `s`, and convert back. For every route position at this office, the first usable trip is `ceil((ready − first) / p)`, if it is below `r`. Dijkstra settles every office once, so each route position is boarded from once.

## Writing The Solution

Read the input, call `earliestArrival`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mail-vans-sorting-rooms-run]]

The time complexity is O((n + K) log K), K is the total route length and the extra space is O(n + K).

Common mistake: keeping only office times, which forces a sorting at every stop.

**When staying is cheaper than changing, the vehicle belongs in the state.**
