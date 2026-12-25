## Problem

**Find the box that directly holds the most boxes.**

```text
Input          Output
((()())(()))   1 2
```

Box 1 holds boxes 2 and 5, and box 2 holds boxes 3 and 4. Both have 2, and box 1 has the smaller number.

## Understand The Problem

- Boxes are numbered by the order of their `(`.
- Only boxes put straight inside count.
- Several boxes may stand outside all others.

> **Note:** The string is a forest written down: each pair of brackets is one node.

## Coming Up With The Solution

### Example 1: a small box with three children

Read `(()()())`. The first bracket opens box 1. Each of the next three boxes is opened while box 1 is on top and closed at once. Box 1 holds 3.

**Why this example?** It shows that closing a box brings the same parent back to the top.

### Brute force

For every opening bracket, scan forward to its end and count boxes one level inside. A very deep log makes this quadratic.

### Optimal

Read the string from left to right with a stack of open boxes. On `(`, if the stack is not empty, add one to the counter of the top box. Then create the next box and push it. On `)`, pop. At the end, go through the boxes in number order and keep the one with the strictly largest counter. That gives the smallest number on a tie. The whole work is one pass.

## Writing The Solution

Read the input, call `busiestBox`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:factory-box-with-most-inside-run]]

The time complexity is O(length) and the extra space is O(length).

Common mistake: adding a new box to all open boxes, which counts deeper boxes too.

**In a bracket string, the top of the stack is always the parent.**
