## Problem

**Count the people who have exactly one grandchild.**

```text
Input                Output
8                    2
1 2 3 4 -1 -1 -1 5
```

The head 1 reaches only 4 two levels down, and 2 reaches only 5. Nobody else has a grandchild, so the answer is 2.

## Understand The Problem

- Each number is one person, and `-1` means that child does not exist.
- A grandchild is exactly two levels below.
- The number of children does not matter.

> **Note:** One child and one grandchild are different things.

## Coming Up With The Solution

### Example 1: two children, one grandchild

Take `6 1 2 -1 -1 3`. The person 6 has children 1 and 2. Child 1 has none and child 2 has one, so 6 has one grandchild and is counted. 2 has a child but no grandchild. The answer is 1.

**Why this example?** The person 6 has two children and still has only one grandchild.

### Brute force

For every person go to each child and list its children, then check that the list has one entry. It is O(n) but needs the tree in arrays.

### Optimal

A parent only needs to know how many children each of its children has. So let the recursive walk return the number of children of its node, with 0 for a missing one. Add the two returned values. If the sum is 1, this person has exactly one grandchild.

## Writing The Solution

Read the input, call `oneGrandchild`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:grandparents-with-one-grandchi-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: counting people with one child, or counting whenever either side returns 1.

**Return to the parent exactly what the parent needs.**
