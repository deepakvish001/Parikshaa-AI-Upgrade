## Problem

**How do you add up a nested list that is deeper than Python lets a function call itself?**

```text
Input                  Output
[ 10 [ 4 [ 1 ] ] 2 ]   9 3
```

The box with 1 is subtracted from 4, giving 3, and that 3 is subtracted from the locker's 10 + 2. The deepest box is at level 3.

## Understand The Problem

- The sign flips at every level, so a number at level 3 is added again.
- Depth 20000 is twenty times the default recursion limit.

> **Note:** `RecursionError` comes from the number of unfinished calls, not from the number of items.

## Coming Up With The Solution

### Example 1: four levels with one number each

Take `[ 1 [ 2 [ 3 [ 4 ] ] ] ]`. From inside: the last box is 4, the next is 3 - 4 = -1, then 2 - (-1) = 3, and the locker is 1 - 3 = -2. The same answer comes from signs by level: 1 - 2 + 3 - 4 = -2.

**Why this example?** it shows that the value needs only the level of each number, not the order of the calls.

### Brute force

Walk the input text with one counter for the level and add or subtract by odd or even. It never recurses, but it works only on the text; the function receives a list.

### Optimal

Put `(locker, 1)` on a list. While the list is not empty, take a pair, update the depth with its level, add or subtract its numbers by the parity of the level, and push each inner box with `level + 1`. Every box is pushed once, so the work is `O(items)`, and the list lives in normal memory, with no limit on depth. Raising the limit with `sys.setrecursionlimit` to more than 20000 also works, but very deep recursion can crash some Python versions.

## Writing The Solution

Read the input, call `open_locker`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(items) and the extra space is O(items).

Common mistake: writing the neat recursive function and testing it only on small lockers.

**When the depth can reach thousands, keep the stack yourself.**
