## Problem

**Find the fewest alternating shifts that finish all jobs under the rules.**

```text
Input   Output
5 4     4
NDDNN
1 2
2 3
3 4
1 5
```

Job 1 is in shift 2, jobs 2 and 3 share shift 3, job 4 is in shift 4 and job 5 in shift 2. So 4 shifts.

## Understand The Problem

- Jobs of the same kind joined by a rule can share a shift.
- Odd shifts are day shifts and even shifts are night shifts.
- A circle of rules makes the work impossible.

> **Note:** Doing each job as early as possible never hurts, because a shift has no limit.

## Coming Up With The Solution

### Example 1: a short chain

Take jobs DND in a line. Job 1 is shift 1, job 2 changes kind and is shift 2, job 3 changes back and is shift 3.

**Why this example?** It shows that only a change of kind costs a new shift.

### Brute force

Play the shifts one by one and scan all jobs for ready ones. A long alternating chain has 50000 shifts, each with a full scan.

### Optimal

Count for every job how many rules still wait. Start with jobs that wait for none. For each rule u to v, v needs shift[u] if the kinds match and shift[u] + 1 if they differ. Keep the largest. If some job is never freed there is a circle.

## Writing The Solution

Read the input, call `fewestShifts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:zoo-keeper-day-night-shifts-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: adding one shift for every rule, or forgetting the circle.

**Longest path in a DAG, where an edge weighs 0 or 1.**
