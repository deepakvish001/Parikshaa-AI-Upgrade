## Problem

**Answer box counts and box starts for a greedy packer while part weights change.**

```text
Input       Output
5 5 5       3 5 4 -1
3 2 4 1 2
2 1 5
3 1 3
1 2 3
2 1 5
3 2 5
```

The first run fills (3,2), (4,1) and (2). Making part 2 weigh 3 stops it from joining part 1, so every later box can shift.

## Understand The Problem

- A run always starts with an empty hand.
- The arm never goes back to a closed box.
- The same part can be in box 1 for one run and in the middle of a box for another.

> **Note:** The only thing that travels from left to right is the weight inside the open box, a number from 0 to `C`, where 0 means no box.

## Coming Up With The Solution

### Example 1: two halves joined

Take `C = 5` and the halves (3) and (2, 4). Entering the second half with an empty hand gives boxes (2), (4). Entering it with weight 3 puts the 2 into the old box, so it opens only one new box. The first half ends with 3, so the whole segment from empty uses 1 + 1 = 2 boxes.

**Why this example?** It shows that the box counts of two halves cannot just be added.

### Brute force

Pack part by part for every query. With 50000 parts and 30000 queries that is about 1.5 billion steps.

### Optimal

A segment acts on the incoming weight: it opens some boxes and leaves some weight. Store both for all `C + 1` inputs. A segment is its left child followed by its right child, so join them by feeding the left output into the right table. A change rebuilds one path in `O(C log n)`. For kind 2 carry one weight through the nodes of the range from left to right. For kind 3 go through the nodes of the suffix until the count would reach `k`, then walk down that node to the leaf.

## Writing The Solution

Read the input, call `runPacker`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:box-packing-line-weight-change-run]]

The time complexity is O(n · C + q · (C · log n)) and the extra space is O(n · C).

Common mistake: applying the nodes of a range in the wrong order. Composition is not commutative.

**When a greedy has a tiny state, a segment can be a function of that state.**
