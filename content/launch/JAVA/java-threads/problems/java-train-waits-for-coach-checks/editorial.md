## Problem

**How does one thread wait until every coach has been checked?**

```text
Input   Output
1       2
3 3     1
2 4     0 go 5
1 0
3 1
```

The latch starts at `3` and each new coach lowers it, so the station master passes after the third report.

## Understand The Problem

- The station master is already waiting when the first report arrives.
- A repeated report changes neither the count nor the total.

> **Note:** a latch only counts calls of `countDown`.

## Coming Up With The Solution

### Example 1: a repeated coach

Take two coaches. Coach `1` reports `7`: it is new, so add `7` and count down to `1`. Coach `1` reports `9`: the set already has it, so do nothing. Coach `2` reports `1`: add `1`, count down to `0`, and the master wakes with `8`.

**Why this example?** without the set, the second report would open the latch with coach `2` unchecked.

### Brute force

Let the master loop, asking how many coaches are checked, until the number is `k`. It burns processor time while the checkers work.

### Optimal

Create `new CountDownLatch(k)`. In `report`, `seen.add(coach)` on a concurrent set returns `true` only for the first report, even if two threads ask together. Only then add the faults and call `countDown()`. `await()` in `waitAndTotal` sleeps until the count is `0`, and everything done before the last `countDown()` is visible to the thread that wakes. Add the faults before counting down.

## Writing The Solution

Make one `Departure`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) and the extra space is O(k).

Common mistake: counting down for every report; repeats then let the train leave early.

**A latch opens once, after exactly as many countdowns as you allow.**
