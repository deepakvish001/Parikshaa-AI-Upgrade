## Problem

**Find how much longer the longest family line is than the shortest one.**

```text
Input                Output
9                    1
1 2 3 4 5 -1 6 7 8
```

Lines end at 7 and 8 in generation 4, at 5 in generation 3 and at 6 in generation 3. So the answer is 4 minus 3.

## Understand The Problem

- Each number is one person, and `-1` means that child does not exist.
- A line ends only at a person with no children at all.
- Lengths count people, starting with 1 at the top.

> **Note:** A person with one child is not the end of a line.

## Coming Up With The Solution

### Example 1: two uneven sides

Take `2 7 1 -1 -1 8`. The oldest member 2 has children 7 and 1. 7 has none, so one line has length 2. 1 has one child, 8, so another line is 2, 1, 8 with length 3. The answer is 1.

**Why this example?** The person 1 has only one child, so no line stops at 1.

### Brute force

Write down a generation number for every person, one more than the parent's, then keep the numbers of childless people and subtract the smallest from the largest. It is O(n) but needs the tree in arrays.

### Optimal

Walk the tree once and hand the generation number from parent to child. A person with no children ends a line, so compare that number with the smallest and the largest seen. Do not go into a missing child. After the walk, print largest minus smallest.

## Writing The Solution

Read the input, call `lineGap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:family-lines-longest-and-short-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: taking a missing child as the end of a line. That makes the shortest line too short whenever someone has one child.

**A line ends at a leaf, not at a missing child.**
