## Problem

**Run the ranger's rope walk and report the number of ropes at every first visit.**

```text
Input   Output
5       0 1 0 2 1
2 3
4 5
0 0
0 0
0 0
```

Platform 1 ties the first rope and platform 2 the second, so platform 4 sees two. Each rope is untied when she comes back through it.

## Understand The Problem

- A right way is a right ladder or a rope.
- A platform with a left ladder is reached twice: first from above, later through its rope.
- Only the first time counts for the answer.

> **Note:** These rules walk the whole tree without any stack. This is known as Morris traversal.

## Coming Up With The Solution

### Example 1: a short chain with one turn

Take 1 with left 2, and 2 with right 3. At 1 she notes 0 ropes, ties a rope from 3 to 1 and goes to 2. Platform 2 has no left ladder, so it notes 1 and she goes to 3. Platform 3 notes 1 too. She follows the rope to 1, unties it and stops, as 1 has no right way. Answers: 0 1 1.

**Why this example?** The rope starts two steps below the platform it returns to, so the search for Q matters.

### Brute force

A tied rope belongs to a platform whose left side we are still inside. So the answer is the number of left ladders on the way down from platform 1.

### Optimal

Simulate the rules and keep one counter. Change a copy of the right array to hold the ropes. Each right ladder is searched at most twice, so the whole walk is linear and needs no stack.

## Writing The Solution

Read the input, call `ropesSeen`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ranger-ropes-tied-on-first-vis-run]]

The time complexity is O(n) and the extra space is O(1) besides the answer.

Common mistake: noting the counter after tying the rope of the current platform. The question asks for the moment before that.

**A temporary link can replace a stack when you need to come back.**
