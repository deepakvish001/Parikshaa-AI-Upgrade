## Problem

**Count the people who have exactly one child.**

```text
Input             Output
7                 2
1 2 3 4 -1 -1 5
```

1 has two children. 2 and 3 have one each. 4 and 5 have none. So the answer is 2.

## Understand The Problem

- Each number that is not `-1` is one person.
- A person has 0, 1 or 2 children.
- Only those with 1 are counted.

> **Note:** It does not matter which side the single child is on.

## Coming Up With The Solution

### Example 1: a lone branch

Take `6 -1 7 8 9`. 6 has one child, 7. 7 has two children, 8 and 9. They have none. The answer is 1.

**Why this example?** It has a single child on the right side, which a one-sided check would miss.

### Brute force

Make arrays of left and right children and count how many of each person's two places are filled. It is O(n).

### Optimal

Visit each person once. Compare the two places: if one is empty and the other is not, add 1. Then visit the children that exist. A leaf has two empty places, so it adds nothing. The walk touches each node once.

## Writing The Solution

Read the input, call `singleParents`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:parents-with-one-child-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: counting every person with an empty place, which also counts the leaves.

**One child means the two sides disagree.**
