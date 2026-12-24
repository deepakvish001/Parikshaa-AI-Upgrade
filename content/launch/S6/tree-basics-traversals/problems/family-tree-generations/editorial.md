## Problem

**Find the largest generation number in the family tree.**

```text
Input               Output
6                   3
11 22 33 44 55 66
```

11 is alone in generation 1. Its children 22 and 33 are generation 2. Their children 44, 55 and 66 are generation 3.

## Understand The Problem

- Each number is one person, and `-1` means that child does not exist.
- Generations are counted from 1 at the top.
- The answer is the length of the longest line going down.

> **Note:** The count is of people in a line, not of the steps between them.

## Coming Up With The Solution

### Example 1: two uneven sides

Take `2 7 1 -1 -1 8`. The oldest member 2 has children 7 and 1. 7 has none. 1 has one child, 8. The longest line is 2, 1, 8, so there are 3 generations.

**Why this example?** The two sides have different lengths, so the answer must come from the longer one.

### Brute force

Write down a generation number for every person, one more than the parent's, and take the largest. It is O(n) and needs the tree in arrays.

### Optimal

Ask each person: how long is the longest line that starts with you? A person with no children answers 1. Otherwise the answer is 1 plus the larger answer of the two children, and a missing child answers 0. The children must answer first, so this works in postorder.

## Writing The Solution

Read the input, call `generations`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:family-tree-generations-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: adding the two children's answers instead of taking the larger one. That counts people, not generations.

**Height of a node is one more than its taller child.**
