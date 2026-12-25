## Problem

**For every visit of the warden, find which waiting complaint has the largest urgency at that minute.**

```text
Input   Output
7       1 2 3 -1
0 9 0
0 4 1
1 5 0
3 0 0
6 0 0
6 0 0
8 0 0
```

At minute 3 the growing complaint is only at 7, so the still one with 9 wins. At minute 6 it has reached 10 and passes the still one with 5.

## Understand The Problem

- A line with `u > 0` adds a complaint. A line with `u = 0` removes one.
- A growing complaint written at minute `t` has urgency `u + (now - t)`.
- A visit to an empty register gives `-1`.

> **Note:** The urgencies change with time, so a heap keyed by the urgency of today would be wrong tomorrow.

## Coming Up With The Solution

### Example 1: two leaking taps

Tap A is written at minute 2 with urgency 1, tap B at minute 9 with urgency 5. At minute 10 A is at 9 and B at 6. At minute 50 A is at 49 and B at 46. The gap stays 3 for ever, because A has key -1 and B has key -4.

**Why this example?** The newer tap started higher and still stays behind. It shows that the starting urgency alone is not the order.

### Brute force

Keep all waiting complaints in a list, and at every visit compute each urgency and take the best. With 20000 complaints and 20000 visits this is 400 million steps.

### Optimal

Write the urgency of a growing complaint as `(u - t) + now`. The part `now` is the same for all of them, so `u - t` orders them for ever. Put these in one max heap, and the still ones in another keyed by `u`. At a visit, take the two tops, add `now` to the growing key, and pop the larger. On a tie pop the smaller number.

## Writing The Solution

Read the input, call `attend`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hostel-complaint-register-most-run]]

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: comparing `u - t` directly with a still urgency. The key is only good inside its own heap.

**When many priorities rise at the same speed, store what does not change and add the time when you look.**
