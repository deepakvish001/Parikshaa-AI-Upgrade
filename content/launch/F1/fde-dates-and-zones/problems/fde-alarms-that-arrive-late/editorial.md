## Problem

**Find how wrong each crane's clock is, mend its times, and name the alarms that waited too long.**

```text
Input
1
{"limit": 600, "alarms": [{"id": "A1", "crane": "TC-04", "made": "2026-05-04 23:55:00", "arrived": "2026-05-05 00:00:00"}, {"id": "A2", "crane": "TC-04", "made": "2026-05-05 01:00:00", "arrived": "2026-05-05 01:35:00"}]}

Output
{"late": ["A2"], "slow": {"TC-04": 300}, "times": ["2026-05-05 00:00:00", "2026-05-05 01:05:00"]}
```

The smaller gap, 5 minutes, is the clock; the other alarm waited 30 minutes more.

## Understand The Problem

- A gap is the clock's error plus the waiting time.
- A fast clock gives gaps below zero, and that is fine.
- An alarm is late by its waiting time, not by its gap.

> **Note:** A clock that also drifts needs this done for short stretches, a day at a time. And tell the customer to set the clocks by the network.

## Coming Up With The Solution

### Example 1: a school bus whose tracker clock is wrong

Gaps of 95, 40 and 41 seconds. The clock is 40 seconds slow, and the waits are 55, 0 and 1 seconds. With a limit of 30 only the first is late.

**Why this example?** The average gap would be about 59, and then two messages would arrive before they were made.

### Brute force

Try every gap of a crane as the error, and test it against each of its alarms. For 200 alarms that is 40000 tests, though only one gap can pass.

### Optimal

One pass keeps the smallest gap for each crane. A second pass adds that error to each `made`, and compares gap minus error with `limit`. Two passes are needed, because the telling alarm may be the last one.

## Writing The Solution

Read the input, call `mend_times`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: Taking the average gap as the error. A single alarm that waited three hours then moves all times of that crane.

**Look for the message that did not wait: it shows the clock.**
