## Problem

**Count the ways to cut the trail into good stages.**

```text
Input     Output
4         5
1 3 2 4
```

For heights 1 3 2 4, the point of height 4 can end a stage that starts at point 1, 3 or 4, but not at point 2, because 2 comes later in that stage and is lower than 3.

## Understand The Problem

- A stage starts at one of its lowest points and ends at one of its highest points.
- Every point is in exactly one stage.
- The answer is printed modulo `1000000007`.

> **Note:** The two rules are about different ends of the stage, so they can be checked by two different structures.

## Coming Up With The Solution

### Example 1: a high point in the middle

Take heights 2, 5, 3, 4. The point of height 4 cannot belong to a stage that contains the 5. So its stage starts at point 3 or 4. The plans before point 3 number 2 and before point 4 number 2, giving 4 plans.

**Why this example?** One high point blocks every earlier start at once, so the allowed starts are a suffix.

### Brute force

For every end, walk back over the starts while keeping the lowest and highest height. This is about n² / 2 = 5 · 10^9 steps.

### Optimal

Let `ways[i]` count the plans of the first i points. A start j is allowed for end i when two things hold. First, no point from j to i is higher than `h[i]`: j lies after the last strictly higher point, which a stack of falling heights gives. Second, no point from j to i is lower than `h[j]`: these are exactly the points left on a stack of rising heights after point i is pushed. Keep on that stack the running sum of `ways[j − 1]`; popping removes its sum too. The allowed starts are the stack entries after the wall, so binary search the wall in the stack and subtract two sums. Each point is pushed and popped at most once in both stacks.

## Writing The Solution

Read the input, call `countPlans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:trek-stages-start-lowest-end-h-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: mixing up strict and not strict. An equal height must neither act as a wall nor remove a start.

**Two rules about two ends of a block often mean two stacks, with sums kept on one of them.**
