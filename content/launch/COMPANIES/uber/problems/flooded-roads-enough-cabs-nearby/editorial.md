## Problem

**For each rider and number of cabs, find the last flood after which enough cabs are still reachable.**

```text
Input       Output
5 5 5 4     3
2 0 3 2 4   2
1 2         0
2 3         -1
3 4
4 5
1 3
4 1 3 5 2
1 4
4 6
5 8
2 12
```

Adding the flooded roads back in reverse, junctions 1 to 3 are together with 5 cabs at time 3, junction 4 joins at time 2 and junction 5 only at time 0. So the four answers are 3, 2, 0 and -1.

## Understand The Problem

- Time `t` means the first `t` floods have happened.
- The count includes cabs at the rider's own junction.
- `-1` means the answer is never true, even at `t = 0`.

> **Note:** The set of reachable cabs only shrinks as t grows, so the answer is one largest t.

## Coming Up With The Solution

### Example 1: a chain that floods from one end

Junctions 1-2-3 with cabs 1, 1, 5. Road 2-3 floods first, then road 1-2. Backwards we join 1-2 at time 1 and then 2-3 at time 0. Junction 1 asking for 2 cabs gets 1, and asking for 7 gets 0.

**Why this example?** It shows that the time of a merge is the number of floods that had happened in that state.

### Brute force

Try every t for each question and search the city again. With 20000 floods and 20000 questions this is far more than a trillion steps.

### Optimal

Start from the state after all floods, join the roads that never close, then add the flooded roads back from last to first. Use union by size without path compression. Each group head keeps a list of (time, cabs). From u, search its list for the first entry with at least k cabs; if there is none, move to the parent and search only from the entry where u's group was added.

## Writing The Solution

Read the input, call `lastSafe`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flooded-roads-enough-cabs-near-run]]

The time complexity is O((n + m) log n + q log² n) and the extra space is O(n + m).

Common mistake: searching the parent's whole history. Entries from before the join belong to a group that did not contain your junction.

**When things are only removed, read time backwards and they are only added.**
