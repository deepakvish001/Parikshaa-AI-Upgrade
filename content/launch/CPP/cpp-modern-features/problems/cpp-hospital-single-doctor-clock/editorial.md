## Problem

**How do we find when each patient finishes, when time can be as large as billions of minutes?**

```text
Input           Output
5               10 1 0
arrive 0 1 10   waiting 1
arrive 2 1 5    14 3 7
arrive 3 3 4    19 2 12
look 10         31 4 0
arrive 30 2 1   idle
```

Patient 1 holds the doctor from 0 to 10. At 10 the doctor picks urgency 3 before urgency 1, so patient 3 goes from 10 to 14 and patient 2 from 14 to 19.

## Understand The Problem

- Time moves only because a command carries a larger `t`.
- A finish at `t` comes before an arrival at `t`.
- One command can finish many visits, each starting where the last ended.

> **Note:** finish times pass the range of `int`, so they are `long long`.

## Coming Up With The Solution

### Example 1: a late look

Three patients come at time 0, each needing 5 minutes, with urgencies 1, 1 and 3, and the next command is `look 100`. Patient 1 came to an idle doctor and ends at 5. Then patient 3 goes first, from 5 to 10, having waited 5. Patient 2 goes from 10 to 15, having waited 10. All three lines print before `waiting 0`.

**Why this example?** the next visit starts at 5 and 10, not at 100.

### Brute force

Tick the clock one minute at a time and check at every minute whether someone finished or arrived. Commands can be a billion minutes apart, so this can take billions of steps for nothing.

### Optimal

Keep the current visit as a tuple with its finish time, and a priority queue of waiting tuples ordered by urgency and then by minus the id. `advance` returns `nullopt` unless the finish is at or before `upto`; otherwise it takes the best waiting patient and starts it at the old finish time. An `optional` lets the caller loop until nothing is left to report, and an `enum class` says whether the doctor is busy.

## Writing The Solution

Make one `Doctor`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: starting the next patient at `upto`, which adds idle minutes that never existed.

**In a simulation, move to the next thing that happens, not to the next minute.**
