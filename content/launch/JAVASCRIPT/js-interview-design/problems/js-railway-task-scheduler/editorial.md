## Problem

**In which order do the planned jobs run when the clock is moved forward, even though jobs change the plan while running?**

```text
Input                         Output
5                             cancel horn no
add bell 5 1                  lamp 2
add gate 5 3 spawn flag 0 9   gate 5
add lamp 2 0                  flag 5
cancel horn                   bell 5
run 10                        now 10
```

In sample 1 `lamp` runs at 2, then `gate` wins the tie at 5 by priority. It plans `flag` with delay 0, which is due at 5 as well and beats `bell` with its priority of 9.

## Understand The Problem

- `now()` inside a task is the due time of that task, so delays count from there.
- Replacing an `id` gives it a new place in the order of calls.

> **Note:** the plan can change between any two tasks of one `runUntil`.

## Coming Up With The Solution

### Example 1: a job that pulls another in

Plan `x` at 3 with priority 1 and `y` at 3 with priority 0, where `x` plans `z` with delay 0 and priority 5. Run until 4. The best task is `x`; the clock is 3 and `z` joins with due 3. The next choice is between `y` and `z`, and `z` wins. Then `y` runs and the clock moves to 4.

**Why this example?** a list made before the run would never contain `z`.

### Brute force

Sort the due tasks once and run them in order. It is short, but a task planned during the run is missed and a cancelled one still runs.

### Optimal

Keep waiting tasks in a `Map` by `id`, so that replacing and cancelling are one step each. Before every run, scan for the smallest due time, then the highest priority, then the smallest sequence number. Remove it, set the clock to its due time, and only then call it, so that it may plan itself again. When nothing is due, set the clock to `t`. With 2000 commands the scan is fast enough.

## Writing The Solution

Make one `Scheduler`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q^2) and the extra space is O(q).

Common mistake: setting the clock to `t` at the start, so that every delay inside a task counts from the wrong moment.

**A scheduler never trusts an order it made before the last task ran.**
