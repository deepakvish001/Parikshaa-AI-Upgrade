## Problem

**For a branch with one sub-branch removed, find the junction that needs the fewest belt moves to gather all parcels.**

```text
Input           Output
7 4             1
1 1 2 2 3 3     2
0 1 0 2 2 4 1   6
1 0             6
1 6
3 0
1 2
```

Junction 1 has two sides with 5 parcels each, so moving down never helps. Shutting junction 6 leaves 6 parcels, 5 of them under junction 2.

## Understand The Problem

- Moving the meeting point from a junction to its child changes the cost by the total minus twice the parcels in the child's branch.
- So go down only when the child holds more than half.
- The parent links with `par[i] < i` allow sizes and the depth-first order without recursion.

> **Note:** A shut branch also reduces every branch above it, up to v.

## Coming Up With The Solution

### Example 1: a short line

Take a line of junctions 1, 2, 3 with parcels 2, 0 and 3. Total is 5. Junction 2 holds 3, more than half, and junction 3 holds 3 too, so the meeting is junction 3. Shut junction 3 and only 2 parcels remain at junction 1.

**Why this example?** The answer jumps to the other end when one branch is shut, which shows that the weights above it must be reduced.

### Brute force

Try every junction for every question and measure all distances. This is far beyond 30000 junctions and questions.

### Optimal

The wanted junction is the deepest one whose counted parcels are more than half. In depth-first order each branch is a segment, so prefix sums give its parcels. The shut branch is one segment to skip. The middle counted parcel lies inside the wanted branch. Find its junction by binary search, then use binary lifting to climb to the first junction holding more than half.

## Writing The Solution

Read the input, call `meetingJunctions`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:meeting-junction-with-closed-b-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: removing the shut parcels from the total only, and not from the branches above the shut junction.

**More than half of the weight pins down the best meeting point, and the middle element finds it.**
