## Problem

**List the tags in marking order when the smaller child is always taken first.**

```text
Input             Output
7                 5 3 4 9 8
5 8 3 -1 -1 9 4
```

The watchman marks 5, then takes 3 because it is smaller than 8. Under 3 he takes 4 before 9. At last he marks 8.

## Understand The Problem

- Tags are all different, so the smaller one is clear.
- A single path is simply followed.
- A junction is marked when first reached.

> **Note:** This is a preorder walk where left and right are replaced by smaller and larger.

## Coming Up With The Solution

### Example 1: a choice at two levels

Take `2 9 4 1 -1`. Mark 2. Children are 9 and 4, so go to 4 first, which has no paths. Then 9, then its child 1. The answer is 2 4 9 1.

**Why this example?** The smaller child sits on the right at the top, so always going left fails.

### Brute force

You can recurse and sort the two children by tag each time. It is correct, but a very long line of junctions needs very deep recursion.

### Optimal

Keep a stack with the post in it. Pop the top junction and mark it. Look at its children. Push the larger tag first and the smaller tag second. The smaller one is now on top, so it and its whole side finish before the larger one is popped. Each junction is pushed once.

## Writing The Solution

Read the input, call `watchRound`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:watchman-takes-smaller-tag-pat-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: pushing the smaller tag first. A stack gives back in reverse order.

**On a stack, push last what you want first.**
