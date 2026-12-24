## Problem

**Decide whether the two halves of the tree are mirror images of each other.**

```text
Input                           Output
13                              1
5 3 3 6 2 2 6 -1 -1 4 -1 -1 4
```

Below the top flower 5 are two flowers with 3 petals. The left 3 has 6 then 2, the right 3 has 2 then 6, and the 4s sit on the inner side.

## Understand The Problem

- Each number is the petal count of one flower.
- In a mirror, a left branch becomes a right branch.
- Both the shape and the counts must agree.

> **Note:** The top flower is on the mirror line, so its own count can be anything.

## Coming Up With The Solution

### Example 1: inner and outer flowers

Take `9 4 4 -1 1 1`. The two flowers with 4 petals form the first pair. The left one has no left flower and the right one has no right flower, so that outer pair is empty on both sides. The left one has 1 on its right and the right one has 1 on its left, so the inner pair matches. The answer is 1.

**Why this example?** The two 1s are on different sides, and that is exactly what a mirror asks for.

### Brute force

Name every flower by its turns from the top. Swap left and right in every name and check that the set of names with counts did not change. It costs O(n · h) for long names.

### Optimal

Start with the pair made of the top flower's left and right flowers. For a pair, both empty is fine and only one empty is not. If both exist, their counts must be equal. Then make two new pairs: the outer one, left of the first with right of the second, and the inner one, right of the first with left of the second. Each flower is in one pair, so the time is O(n).

## Writing The Solution

Read the input, call `isMirrorDoor`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:carved-door-vine-mirror-check-run]]

The time complexity is O(n) and the extra space is O(h), h is the height.

Common mistake: comparing left with left. That asks whether the halves are copies, which is a different question.

**A mirror check is a two-pointer walk that goes opposite ways.**
