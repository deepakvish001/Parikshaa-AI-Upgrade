## Problem

**Make the poorest station as rich as possible using belts that swallow some of what is sent.**

```text
Input    Output
3        5
12 1 5
2 1
```

For T = 5 station 1 has 7 spare, so 5 arrive at station 2. Station 2 then has 1 spare, which its belt swallows, and station 3 already has 5. For T = 6 the last station stays short.

## Understand The Problem

- A belt is used in one direction only.
- The loss is at most `w_i`, so sending `w_i` or fewer delivers nothing.
- Nobody has to send anything.

> **Note:** If `T` is possible, every smaller value is possible too, so we can binary search.

## Coming Up With The Solution

### Example 1: a need that travels

Take stocks 1, 2, 20 with losses 3 and 4, and test T = 5. Station 1 needs 4, so station 2 must send 4 + 3 = 7. Station 2 has 2 and wants to keep 5, so it needs 3 + 7 = 10. Station 3 must send 10 + 4 = 14 and keeps 6, which is enough.

**Why this example?** It shows how a need grows by the loss of every belt it crosses.

### Brute force

Try every amount in both directions on every belt, for every T. This explodes with 30000 stations and stocks near 10^9.

### Optimal

Fix `T` and look at station 1. If it has spare `s`, the only useful thing is to send all of it right, and `max(0, s − w)` arrives. If it is short by `x`, station 2 must send `x + w`. Either way station 2 now sees one signed number. Repeat to the end. `T` is possible when the last station, after that number, has at least `T`. One sweep is linear, and binary search adds a factor of about 30. Use 64 bits: needs add up.

## Writing The Solution

Read the input, call `bestStock`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:leaky-belts-fill-every-station-run]]

The time complexity is O(n log(max a)) and the extra space is O(1) besides the input.

Common mistake: subtracting `w` from a spare that is smaller than `w`, which creates a need out of nothing.

**On a line, everything to the left can be summed up in one signed number.**
