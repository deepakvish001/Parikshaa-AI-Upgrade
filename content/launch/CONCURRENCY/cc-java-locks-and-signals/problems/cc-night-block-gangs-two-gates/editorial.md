## Problem

**How do you make gangs and a controller wait for each other at the report, the power cut and the finish?**

```text
Input        Output
1            cut: reported 3
3 40 25 35   restore: finished 3, early 0, metres 100, faults 0
```

The three gangs report, so the cut shows `reported 3`. Their work adds to `100`, and the restore comes after all three.

## Understand The Problem

- The controller waits for `g` reports.
- Every gang waits for one event, the cut.
- The controller waits again for `g` finishes, failed or not.

> **Note:** the gangs never wait for each other directly, only for the controller's cut.

## Coming Up With The Solution

### Example 1: one slow gang

Take `g = 2`. Gang A reports and waits at the cut. The controller sees 1 report of 2 and sleeps. Gang B reports, the controller wakes, cuts the power and opens the gate. A works and finishes, but the controller waits on the finished count until B is done too. Only then the power returns.

**Why this example?** it shows both gates: one holds the workers, one holds the controller.

### Brute force

Keep `reported`, `cutDone` and `finished` under `synchronized`, and wait in `while` loops with `notifyAll`. It is correct, but it is three waiting rules written by hand.

### Optimal

A `CountDownLatch` waits until it has been counted down to zero. Use one with count `g` for the reports, one with count `1` as the start gate, and one with count `g` for the finished gangs. A gang reports, counts down the first, awaits the gate, works, and counts down the last in `finally`. The controller awaits the reports, cuts, opens the gate, awaits the finishes and restores. A latch cannot be reset, so each night gets a new object.

## Writing The Solution

Make one `BlockWork`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t * g) and the extra space is O(1).

Common mistake: counting down after the work without `finally`, so one failed gang leaves the controller waiting for ever.

**Start gate of one, done gate of many, and the count down in `finally`.**
