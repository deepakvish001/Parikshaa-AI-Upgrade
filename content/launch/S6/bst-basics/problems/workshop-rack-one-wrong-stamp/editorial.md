## Problem

**Count the hooks that alone could be re-stamped to make the rack right.**

```text
Input    Output
5        2 1
20 2 3
10 0 4
40 0 5
30 0 0
50 0 0
```

The list is 10 30 20 40 50. Both 30 and 20 touch the only bad pair and both have room, so there are two suspects.

## Understand The Problem

- Only one number may change, not the shape.
- The new number is a whole number from 1 to 10^9.
- A good rack and a hopeless rack have their own outputs.

> **Note:** The rack is right exactly when its left to right list strictly rises.

## Coming Up With The Solution

### Example 1: only one side has room

The list 1, 7, 2, 3. The bad pair is 7, 2. Hook 7 sits between 1 and 2: no room. Hook 2 sits between 7 and 3: no room either. So the output is -1 -1.

**Why this example?** Touching the bad pair is not enough without room.

### Brute force

Try many numbers on each hook and check the whole rack each time. That grows with the cube of n.

### Optimal

Make the inorder list with 0 in front and 10^9 + 1 behind. Count pairs that do not rise. A position is a suspect when the bad pairs beside it are all of them and its neighbours differ by at least 2.

## Writing The Solution

Read the input, call `suspects`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:workshop-rack-one-wrong-stamp-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: skipping the room check, or allowing equal numbers.

**One change can only fix the pairs it touches.**
