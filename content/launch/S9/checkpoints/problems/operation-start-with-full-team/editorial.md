## Problem

**Find the first minute from which at least p surgeons and q anaesthetists stay present for d minutes.**

```text
Input     Output
3 1 1 8   4
S 2 7
A 4 20
S 7 15
```

In sample 1 the team becomes complete at minute 4. At minute 7 one surgeon leaves while another arrives, so nothing breaks. The stretch from 4 to 15 is long enough, and the answer is 4.

## Understand The Problem

- A doctor counts from minute `l` and no longer counts at minute `r`.
- Different doctors may cover different parts of the operation.
- A start is possible only if the whole next `d` minutes are complete.

> **Note:** Events of the same minute must be applied together, or a handover looks like a gap.

## Coming Up With The Solution

### Example 1: a handover between two surgeons

Take one anaesthetist from 0 to 10, a surgeon from 0 to 4 and another from 4 to 10, with d equal to 9. At minute 4 the count of surgeons goes down and up at once and stays 1. So the stretch runs from 0 to 10, and the answer is 0.

**Why this example?** A program that reads the leaving event first sees zero surgeons for a moment and breaks the stretch in two.

### Brute force

Try each arrival time as a start and count the doctors at every change inside the next d minutes. With 30000 slots this needs billions of steps.

### Optimal

The counts change only when somebody arrives or leaves. Make two events per slot and sort them by time. Walk through the times: apply every event of that time, then ask if the team is complete. If a good stretch begins, remember its first minute. When it ends, its length is the current time minus that minute; if this is at least d, that first minute is the answer. All doctors leave in the end, so every stretch gets closed.

## Writing The Solution

Read the input, call `earliestStart`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:operation-start-with-full-team-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: restarting the stretch at every event, although the team stayed complete.

**In a sweep, finish all changes of one moment before you judge it.**
