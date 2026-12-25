## Problem

**Find the smallest starting strength that can crush all rocks `l..r` in the best order.**

```text
Input        Output
5 3          14
2 1 9 4 30   2
1 5          5
1 4
3 4
```

In test 1 the rocks before 30 add up to 16. So 30 needs a start of 14, and this is the largest need.

## Understand The Problem

- The best order is from soft to hard: a softer rock can never hurt.
- A rock `x` needs a start of at least `x` minus the sum of the softer rocks of the test.
- The answer is the largest of these needs.

> **Note:** Sums reach 5 · 10^10, so use 64-bit numbers.

## Coming Up With The Solution

### Example 1: stuck at two places

Take the rocks 6, 7, 1, 20. The groups are {1}, {6, 7} and {20}. The bounds are 1, then 6 - 1 = 5, then 20 - 14 = 6. The answer is 6: strength 6 becomes 7, 13, 20 and 40.

**Why this example?** The rock 7 is never the problem. After 6 is crushed, the strength is at least 12.

### Brute force

Sort the rocks of each test. That is up to 25000 sorts of 50000 rocks, far too slow.

### Optimal

Group the rocks by their highest bit. If the crusher can crush the softest rock `x` of a group, its strength is then at least `2x`, which is more than every rock of this group. So each group gives only one bound: its softest rock in the range minus the sum of all lower groups in the range. Handle one group at a time for all tests: a list of the group's rocks, prefix sums, and a sparse table for the minimum. There are only 20 groups.

## Writing The Solution

Read the input, call `leastStart`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rock-crusher-least-start-run]]

The time complexity is O(n log n + (n + q) log V), V is the largest hardness and the extra space is O(n log n + q).

Common mistake: checking only the hardest rock. The crusher can get stuck much earlier.

**When a value at least doubles at each obstacle, there are only about log V obstacles to check.**
