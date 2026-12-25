## Problem

**Count the joints whose grade is the same as the grade of the pump joint.**

```text
Input       Output
5           2
1 2 3 4 5
```

Two ends below joint 2 give it grade 2. The pump joint sees 2 and 1, so it keeps 2. Joint 2 and the pump joint are the main line.

## Understand The Problem

- The tree is given level by level, and tag numbers do not matter.
- A grade rises only where two sides of equal grade meet.
- The answer counts joints, not the grade.

> **Note:** A grade is not the height. A very long single line still has grade 1.

## Coming Up With The Solution

### Example 1: a fork under a line

Take `1 2 -1 3 4`. Joints 3 and 4 have grade 1. Joint 2 has two equal sides, so it gets 2. The pump joint has one side only, so it also has 2. Two joints are on the main line.

**Why this example?** The single pipe above the fork shows that one side passes its grade up unchanged.

### Brute force

For every joint, grade its whole part again, then count. This is correct, but on a line of 10000 joints it takes about 50 million steps.

### Optimal

A joint needs only the grades of its two sides. So one recursion that returns the grade is enough. A missing side counts as 0, which makes a joint with no pipes get 1 and a joint with one pipe keep the grade below. At every joint, add 1 to a small array at its grade. When the recursion ends, read the array at the pump joint's grade.

## Writing The Solution

Read the input, call `mainLineJoints`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:thick-main-line-joints-run]]

The time complexity is O(n) and the extra space is O(h), h is the height.

Common mistake: adding 1 above the larger side at every joint, which computes the height.

**Return one value upward and count on the side.**
