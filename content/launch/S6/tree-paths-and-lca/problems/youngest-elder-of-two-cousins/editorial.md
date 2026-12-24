## Problem

**Find the lowest member who is above both a and b.**

```text
Input                     Output
10                        3
1 3 2 4 7 -1 -1 -1 -1 9
4 9
```

In sample 1 the way up from 4 is 4, 3, 1. The way up from 9 is 9, 7, 3, 1. They join at member 3, and everything above it is shared.

## Understand The Problem

- A member counts as above himself.
- The people above a member form one single line to the top.
- The two lines of `a` and `b` meet and then stay together.

> **Note:** When `a` is above `b`, the answer is `a` itself. Your climb must be allowed to stop at its first step.

## Coming Up With The Solution

### Example 1: two branches

Take `1 2 3 4 5 6 7` with a = 5 and b = 4. Above 5 are 5, 2, 1: mark them. Climb from 4: it is not marked, so go to 2. Member 2 is marked. The answer is 2, and member 1, also common, is higher and so not wanted.

**Why this example?** Two people are common here, 2 and 1. It shows why the first meeting point is the right one.

### Brute force

Test each of the 10^4 members by climbing from `a` and from `b` again, then pick the deepest that passes. That is about 10^8 steps on one long line.

### Optimal

Note the parent of every member in one walk over the tree. Climb from `a` to the top and mark each member. Then climb from `b` and stop at the first marked one. All members below it on b's side are not above `a`, and all above it are higher, so it is the lowest common one.

## Writing The Solution

Read the input, call `commonElder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:youngest-elder-of-two-cousins-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: starting the climb from the parent of `b`. If `b` is above `a`, you step past the answer.

**Mark one way up, walk the other, stop at the first mark.**
