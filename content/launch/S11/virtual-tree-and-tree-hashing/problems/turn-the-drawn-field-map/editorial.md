## Problem

**Decide for each pair whether one drawing can be turned and renamed into the other without flipping it.**

```text
Input     Output
2         YES
7         NO
3 2 3 5
1 1
2 1 4
1 3
3 1 6 7
1 5
1 5
3 5 2 3
1 1
2 1 4
1 3
3 1 6 7
1 5
1 5
7
3 2 3 5
1 1
2 1 4
1 3
3 1 6 7
1 5
1 5
3 3 2 5
1 1
2 1 4
1 3
3 1 6 7
1 5
1 5
```

Around the centre of pair 1 the clockwise circle is the same, only started elsewhere. In pair 2 the circle runs backwards.

## Understand The Problem

- A neighbour list is a circle: where it starts means nothing.
- Its direction matters: reversing it is a flip.
- Junction numbers mean nothing.

> **Note:** With only one or two tracks at a junction there is no difference between a circle and its mirror.

## Coming Up With The Solution

### Example 1: a flip hidden below the centre

A centre has three different branches, and one of them ends in a fork of two unlike arms. Swapping the two arms of the fork leaves the circle at the centre looking the same by size, but the branch now reads its children the other way, so the drawings differ.

**Why this example?** Order matters at every junction, not only at the centre.

### Brute force

Read each drawing from every junction and every starting neighbour and keep the smallest text. That is `O(n²)` for one pair.

### Optimal

A renaming that keeps tracks must send the centre to the centre, and a tree has one or two centres. Find them by peeling leaves. Root at a centre. For any other junction, the clockwise list after its parent is a fixed sequence of children, so give equal sequences equal numbers, bottom-up, with one dictionary shared by both drawings. The centre has no parent, so its list is a circle: find its smallest rotation in linear time with two pointers. A drawing's code is the smallest result over its centres, and two drawings match when the codes are equal.

## Writing The Solution

Read the input, call `sameDrawing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:turn-the-drawn-field-map-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: sorting the children, as one would for an ordinary tree shape. That throws away the order the question is about.

**A parent turns a circle into a line; only the root needs the smallest rotation.**
