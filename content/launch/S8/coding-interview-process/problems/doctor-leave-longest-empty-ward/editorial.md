## Problem

**Choose one doctor to remove so that the longest unbroken empty time is as large as possible.**

```text
Input   Output
20 3    8 3
2 8
6 12
15 18
```

Doctor 3's shift is the only cover between minute 15 and 18, and both sides of it are free. Removing it joins 12 to 20 into one gap of 8.

## Understand The Problem

- A shift covers the time from `start` up to `end`, so a shift that ends at 4 and one that starts at 4 leave no gap.
- One doctor must take leave.
- An old gap counts too, whoever is away.

> **Note:** Clarify with the interviewer: must the leave happen, and is it one gap or the total? Then give the remove-and-merge idea, and improve it.

## Coming Up With The Solution

### Example 1: one shift with two exclusive parts

Take a day of 20 with shifts 0 to 14 and 6 to 8, and a third from 16 to 20. Without the first doctor, 0 to 6 is empty, then 6 to 8 is covered, then 8 to 16 is empty: 8 minutes. The old gap of 14 to 16 is inside that run.

**Why this example?** One removed shift can open two separate gaps, and only the longer one counts.

### Brute force

For each doctor, merge all other shifts and find the largest gap. With 40000 doctors that is 1.6 billion steps.

### Optimal

Sort all starts and ends. Between two neighbouring times the set of doctors on duty does not change. A piece stays empty without doctor `i` when no one covers it, or only `i` does. Walk the pieces and keep the run for the current owner. A new owner's run begins with the free minutes just before it. A piece with two or more doctors ends every run. XOR of the numbers on duty names the single doctor.

## Writing The Solution

Read the input, call `worstLeave`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:doctor-leave-longest-empty-war-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: comparing only with the previous and next shift. A long earlier shift may still cover the ward.

**To judge every removal at once, ask which pieces have only one owner.**
