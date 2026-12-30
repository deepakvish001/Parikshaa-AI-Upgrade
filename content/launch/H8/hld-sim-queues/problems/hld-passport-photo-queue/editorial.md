## Problem

**Choose the workers of the whole day and one short shift so that no photo gets too old, at a price within the budget.**

```text
Input
2
{"arrivals": [20, 20, 90, 60, 20, 0], "per_worker": 10, "limit": 1, "shift": 2, "licences": 10, "worker_price": 60, "extra_price": 25, "budget": 245}
{"arrivals": [20, 20, 90, 60, 20, 0], "per_worker": 10, "limit": 1, "shift": 2, "licences": 6, "worker_price": 60, "extra_price": 25, "budget": 260}

Output
{"workers": 2, "extra": 5, "start": 2}
oldest:ok closing:ok licences:ok cost:ok
{"workers": 3, "extra": 3, "start": 2}
oldest:ok closing:ok licences:ok cost:ok
```

The rush of 90 and 60 photos needs 7 pairs of hands, but only for two slots. So 2 stay all day and 5 come for the shift.

## Understand The Problem

- A photo may wait, as long as it is gone before its age passes the limit. So the queue may stand for a while.
- The closing need is stricter than the age in the last slot: nothing may be left.
- Licences count the extras even in slots where they are not there.

> **Note:** The judge does not compare your design with ours. It plays the same day with yours.

## Coming Up With The Solution

### Example 1: how long may the queue be?

Say 10, 40 and 15 photos came in slots 0, 1 and 2, and the limit is 1. After slot 2 the photos of slots 1 and 2 may still be there, 55 in all. With 56 in the queue, one photo of slot 0 must be among them, and it is 2 slots old.

**Why this example?** The oldest go first, so the length alone tells the age. No list of photos is needed.

### Brute force

All pairs of workers and extras with all 48 starts are over 100,000 designs, and each has to play the whole day.

### Optimal

Take each start in turn. For a fixed start, more people never hurt the age, so for each count of workers there is a smallest number of extras. That number never rises when the workers do. So go up with the workers and let the extras fall: at most 120 runs for a start, instead of 3600. Every pair on this edge is priced, because a short shift is sometimes cheap and sometimes dear.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(slots² · (workers + extra)) and the extra space is O(slots).

Common mistake: Placing the shift where the most photos arrive. The rush has to be met before the queue is too long, and the limit decides how much of it can wait until later.

**Watch the age of the oldest message, and let a short shift carry a short rush.**
