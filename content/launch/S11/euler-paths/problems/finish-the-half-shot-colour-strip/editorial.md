## Problem

**Complete the strip so that every string of length L appears once, choosing the smallest such strip.**

```text
Input   Output
2 3     1110001011
111
```

After 111 the digits 0001011 give the takes 110, 100, 000, 001, 010, 101 and 011. Together with 111 that is all eight.

## Understand The Problem

- A group is the last `L−1` digits. Adding digit `d` uses one take and moves to a new group.
- The frames already shot are one walk through these groups.
- A finished strip uses every take that is left, once each.

> **Note:** With `L = 1` there is only one group, the empty one.

## Coming Up With The Solution

### Example 1: two colours, takes of two frames

Say the shot frames are 01. The groups are the single digits 0 and 1. The take 01 is used, and we stand at 1. Unused are 00, 10 and 11. From 1, digit 0 comes first, then 00 is a loop at 0. That route ends at 0 and strands 11. Backing out places 11 before it, giving 01100.

**Why this example?** It shows that the smallest next digit is not always safe.

### Brute force

Add the smallest digit and search the whole graph to see whether all other takes are still reachable. It is correct, but it costs about the square of 100000.

### Optimal

Takes are directed edges between groups. The full graph has equal in and out counts, and you removed one walk, so the rest always has the counts of one path from your group. Only reachability can fail. Run Hierholzer with an explicit stack, trying digits from small to large, and write a digit when you back out of its edge. Reverse the written digits. If fewer digits than unused takes were written, print `-1`. Also print `-1` if the shot frames repeat a take.

## Writing The Solution

Read the input, call `finishStrip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:finish-the-half-shot-colour-st-run]]

The time complexity is O(k^L + L · length of shot) and the extra space is O(k^L).

Common mistake: walking greedily and stopping when stuck. A side loop can still be inserted earlier.

**Removing a walk from a balanced graph keeps it ready for an Euler path; only connectivity needs a check.**
