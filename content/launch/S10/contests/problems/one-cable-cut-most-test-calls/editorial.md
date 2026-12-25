## Problem

**Find the cable whose cut disconnects the most of the daily calls.**

```text
Input   Output
6 6 3   4 2
1 2
2 3
3 1
3 4
4 5
4 6
1 5
2 6
5 6
```

Only cables 4, 5 and 6 are bridges, and each of them loses 2 calls, so the smallest, 4, is printed.

## Understand The Problem

- A cable on a ring is never a problem.
- Two cables between the same towers form a ring.
- A lost call has exactly one end on each side of the cut.

> **Note:** A search tree turns "one side of a cut" into "a subtree".

## Coming Up With The Solution

### Example 1: a line with a ring

Ring 1-2-3 and a tail 3-4. Calls 1-4, 2-4 and 1-2. Only the tail is a bridge. Tower 4 gets 2, so the tail loses 2 calls.

**Why this example?** The call inside the ring is not counted anywhere on a bridge.

### Brute force

Cut each cable, search the network and check all calls. That is about 40000 times 90000 steps.

### Optimal

Run a depth-first search from tower 1, keeping entry times and low values. The cable from v to its parent is a bridge when low of v is larger than the entry time of the parent. For each call add 1 at both ends and subtract 2 at their lowest common ancestor. Summing from the leaves up gives, at v, the calls with exactly one end in the subtree of v. Take the bridge with the largest value and the smallest number.

## Writing The Solution

Read the input, call `weakestCable`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-cable-cut-most-test-calls-run]]

The time complexity is O((n + m + k) log n) and the extra space is O(n + m + k).

Common mistake: skipping the parent tower instead of the cable used, which turns a double cable into a bridge.

**Bridge plus path counting is one search and one pass upwards.**
