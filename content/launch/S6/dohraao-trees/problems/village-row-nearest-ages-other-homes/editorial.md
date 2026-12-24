## Problem

**Find the smallest age difference between two people of one generation who have different parents.**

```text
Input                Output
7                    2
60 30 34 8 9 15 11
1 1 2 2 3 3
```

Generation 2 has ages 8, 9 from one home and 15, 11 from another. The closest mixed pair is 9 and 11.

## Understand The Problem

- A generation is the depth in the family tree.
- Siblings are never a pair.
- With no allowed pair the answer is `-1`.

> **Note:** The smallest difference in a generation may belong to siblings, which does not count.

## Coming Up With The Solution

### Example 1: two homes with interleaved ages

Take ages 10, 12 in one home and 13, 30 in another, all in one generation. Sorted they are 10, 12, 13, 30. The pair 10, 12 is from one home. The pair 12, 13 is mixed and gives 1.

**Why this example?** The closest pair overall is not allowed, so each neighbour pair must be checked for its homes.

### Brute force

Compare every two people. With 100000 people there are about 5 billion pairs.

### Optimal

Sort people by generation and then age. Suppose two allowed people are not neighbours. Going from one to the other, the parent must change at some neighbouring pair, and that pair is at least as close. So checking neighbours is enough.

## Writing The Solution

Read the input, call `closestAges`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:village-row-nearest-ages-other-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: taking the smallest neighbour difference without checking the parents.

**A rule on pairs can still be met by neighbours in sorted order.**
