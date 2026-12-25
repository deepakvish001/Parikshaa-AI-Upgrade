## Problem

**For each audited stretch, count the booths that beat every neighbour inside the stretch.**

```text
Input     Output
4 2 1     0
5 8 8 3   1
1 4
3 4
```

The booths have votes 5 8 8 3 and d = 1. Over 1 to 4 the two 8s block each other, so there is no topper and the answer is 0. Over 3 to 4 booth 2 is gone, booth 3 beats booth 4 and the answer is 1.

## Understand The Problem

- The neighbourhood is measured in booth numbers, up to d on each side.
- The audit cuts it off: a bigger booth outside the stretch does not matter.
- An equal neighbour inside the stretch is enough to lose.

> **Note:** Toppers of the whole road are not enough, since an audit can create new ones.

## Coming Up With The Solution

### Example 1: a falling row

Take votes 6 2 4 1 with d = 2. Booth 3 has 4 votes. The nearest booth on its left with at least 4 is booth 1, two places away, so booth 3 is a topper only when l is 2 or 3. On its right there is nothing, so any r from 3 to 4 works. Audit 1 to 4 has toppers: only booth 1. Audit 2 to 4 has booth 3 as its single topper.

**Why this example?** Booth 3 loses or wins only by whether booth 1 is inside the audit.

### Brute force

For every audit compare each booth with up to 2d neighbours. With 50000 audits of 50000 booths that is far beyond any limit, and even one stack pass per audit costs billions.

### Optimal

For booth i find the nearest booth on each side with at least as many votes, using a monotonic stack. If it is farther than d, ignore it. Booth i is a topper exactly when l is after the left one and at most i, and r is at least i and before the right one. Each booth is a rectangle in the (l, r) plane, and an audit is a point. Sweep l from left to right, add and remove rectangles as ranges of r in a Fenwick tree, and read the value at r.

## Writing The Solution

Read the input, call `localToppers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:local-toppers-on-an-audited-st-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: popping equal values from the stack, which lets two equal neighbours both count.

**When a query changes who counts, turn each element into the set of queries that count it.**
