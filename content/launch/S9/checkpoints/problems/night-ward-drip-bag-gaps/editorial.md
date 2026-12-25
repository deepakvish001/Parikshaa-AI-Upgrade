## Problem

**Count the minutes, among the first `T`, in which the patient gets no medicine.**

```text
Input       Output
2           6
10 2 4 20   2
12 3 3 10
```

For the first patient a bag is empty after 5 minutes, but the nurse comes at minute 8. That leaves 3 dry minutes in every 8, and 20 minutes hold two such rounds plus 4 good minutes.

## Understand The Problem

- A bag with a little medicine left still gives a full minute.
- The bag is changed only at a visit, never between visits.
- `T` is far too large to walk through minute by minute.

> **Note:** A visit at the very minute the bag becomes empty counts. She changes it at once, so no minute is lost.

## Coming Up With The Solution

### Example 1: one patient with a long bag

Take `v = 20`, `r = 3`, `c = 4`, `T = 30`. The bag lasts 7 minutes. The visits are at 4, 8, 12 and so on, so it is changed at minute 8. A round is 8 minutes with 1 dry minute. In 30 minutes there are 3 whole rounds and 6 more minutes. Those 6 minutes all have medicine, so the answer is 3.

**Why this example?** The bag does not divide evenly, so it shows why the life of a bag is rounded up.

### Brute force

Move one minute at a time and keep the medicine left. It is easy to trust, but `T` can be `10^15` minutes, which no computer finishes in time.

### Optimal

A bag lasts `L = ceil(v / r)` minutes. It is replaced at `P`, the first multiple of `c` that is at least `L`. At that moment everything is as it was at time 0, so time is a chain of equal rounds. Each round has `P - L` dry minutes. Take `T // P` whole rounds. In the unfinished part of `T % P` minutes, only the minutes after the first `L` are dry.

## Writing The Solution

Read the input, call `dryMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:night-ward-drip-bag-gaps-run]]

The time complexity is O(q) and the extra space is O(1).

Common mistake: using `v // r`. A bag of 7 ml at 2 ml a minute runs for 4 minutes, not 3.

**When the world resets itself, solve one round and then count the rounds.**
