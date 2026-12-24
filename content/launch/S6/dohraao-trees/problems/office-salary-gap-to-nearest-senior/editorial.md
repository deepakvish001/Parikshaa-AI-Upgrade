## Problem

**Add up, for every employee, the smallest salary difference to any boss.**

```text
Input               Output
6                   81
50 80 30 52 78 31
1 1 2 3 3
```

For the chain 10, 90, 12, employee 3 is compared with both 90 and 10, and 10 gives the smaller difference of 2.

## Understand The Problem

- A boss is any node above on the path to employee 1.
- Colleagues in other branches are not bosses.
- The sum may be larger than a 32-bit integer.

> **Note:** The direct boss is not always the closest in salary.

## Coming Up With The Solution

### Example 1: a chain with a fork

Take head 40, a child 70 and under it two children 45 and 68. The child 70 has gap 30. For 45 the bosses are 40 and 70, so 5. For 68 they are 40 and 70, so 2. The sum is 37.

**Why this example?** The two grandchildren pick different bosses as the closest.

### Brute force

Climb from each employee to the head and compare. One long chain of 100000 makes about 5 billion comparisons.

### Optimal

During a depth first walk the salaries on the current path are exactly the bosses. Keep them in an ordered multiset. The closest value is the first one not below yours, or the one just before it. Insert on entry and remove on exit.

## Writing The Solution

Read the input, call `totalGap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:office-salary-gap-to-nearest-s-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting to remove a salary on the way back, so other branches leak in.

**Keep a data structure that matches the current root path.**
