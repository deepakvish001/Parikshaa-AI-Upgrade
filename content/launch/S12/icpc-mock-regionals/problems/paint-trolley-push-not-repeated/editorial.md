## Problem

**Find the first painter's total minus the second's when both play their best.**

```text
Input       Output
5 2         1
0 3 1 4 2
```

Meera can push 1 or 2. After a push of 1 to booth 2, Farhan must push 2 to booth 4, and Meera then pushes 1 to booth 5. She gets 3 + 2 and he gets 4, so the lead is 1. The other first push loses.

## Understand The Problem

- The painter to move gets the points of the booth reached.
- Only the length of the last push is forbidden.
- A painter with no legal push ends the game.

> **Note:** Penalties are forced too: a painter cannot pass while a legal push exists.

## Coming Up With The Solution

### Example 1: three booths and one push length

Take `k = 1` and points `0, 5, 100`. Booth 3 has no push, so its value is 0. From booth 2, the only push has length 1 and is worth 100. From booth 1 the push is worth 5 minus the value of booth 2 after banning length 1. That value is 0, because nothing else exists. So the answer is 5, not -95.

**Why this example?** It shows that a ban can end the game early.

### Brute force

Keep a value for every pair of booth and banned length and try every push. That is about n times k squared steps, far too slow for 80000.

### Optimal

The banned length only matters when it is the best push. So each booth needs its best value, the length giving it, and the second best. Going backwards, booth j is worth `a[j] - best[j]` to earlier booths. Only one earlier booth, at distance equal to j's best length, gets `a[j] - second[j]`. A heap over the next k booths plus these special entries gives the top two in O(log n). When `j` has a single push and it loses points, the ban helps: then put `j` into the heap only after its special source is done.

## Writing The Solution

Read the input, call `bestLead`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:paint-trolley-push-not-repeate-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting that a booth with a single push becomes a dead end when that length is banned.

**When a rule bans one choice, the best two answers are enough.**
