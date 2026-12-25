## Problem

**List the family with the smaller side of every person first.**

```text
Input   Output
5       1 3 2 4 5
2 3
4 5
0 0
0 0
0 0
```

Person 3 alone is smaller than the group 2, 4, 5, so 3 comes right after 1. Then 2 with its two equal sides.

## Understand The Problem

- The queue starts with the person and then takes one side completely before the other.
- A side is compared by the number of people, not by its height.
- An empty side has zero people.

> **Note:** The order of the two sides can be different at every person.

## Coming Up With The Solution

### Example 1: a tall side that is not large

Let person 1 have left 2 and right 3. Person 2 has a chain 4 below it, and person 3 has children 5 and 6. The left side holds two people and the right side three, so the queue is 1, 2, 4, 3, 5, 6.

**Why this example?** Both sides are two floors high, so only counting people tells them apart.

### Brute force

Build the queue of each child by recursion and join the shorter one first. Lists are copied again at every level, which costs about n squared on a long line.

### Optimal

Sizes come from the bottom. List people from the top, then walk that list backwards and add the sizes of the children. After that one stack gives the queue: push the larger side first so the smaller one is on top.

## Writing The Solution

Read the input, call `sweetQueue`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:reunion-sweets-smaller-family-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: letting the right side win a tie. The rule says the left side goes first when the sizes are equal.

**Compute what you need from the bottom, then write the order from the top.**
