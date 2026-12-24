## Problem

**Add the cans of the lane end houses that were reached by a left lane.**

```text
Input           Output
7               10
1 2 3 4 5 6 7
```

The lane ends are 4, 5, 6 and 7. The houses 4 and 6 are left children, so the total is 10.

## Understand The Problem

- Each number is the cans one house needs, and `-1` means no lane.
- A house must be a lane end and on the left of its parent.
- The temple house never counts.

> **Note:** Being reached by a left lane at some earlier point is not enough, only the last lane matters.

## Coming Up With The Solution

### Example 1: a left turn after a right turn

Take `5 -1 9 3`. From 5 the right lane reaches 9, and from 9 the left lane reaches 3. 3 is a lane end on the left, so the total is 3.

**Why this example?** The counted house is deep inside the right side, so the whole tree has to be searched.

### Brute force

Look at every left child and check that it has no children of its own. This is also O(n), using arrays.

### Optimal

A house does not know its own side, but its parent does. So pass a flag along: true when going left, false when going right, and false for the temple house. At a lane end, add the cans only if the flag is true. Visit both children otherwise.

## Writing The Solution

Read the input, call `leftEndTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:left-lane-end-houses-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: adding every left house, including the ones from which lanes go on.

**What a node cannot see, the parent can pass down.**
