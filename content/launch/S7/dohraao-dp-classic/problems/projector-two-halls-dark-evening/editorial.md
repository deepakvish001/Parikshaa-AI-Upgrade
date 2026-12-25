## Problem

**Earn the most with one projector that can be moved at most k times, losing the evening of each move.**

```text
Input        Output
5 1          37
10 9 1 1 1
2 1 8 9 9
```

Hall 1 gives 10 and 9, evening 3 is lost to moving, and hall 2 gives 9 and 9, which makes 37.

## Understand The Problem

- Only the hall with the projector earns.
- The first placement is free and does not count as a move.
- A move costs one whole evening.

> **Note:** Moving to the richer hall every evening wastes both moves and evenings.

## Coming Up With The Solution

### Example 1: a move that does not pay

Take one move, x = 5, 5, 5 and y = 0, 8, 0. Staying in hall 1 earns 15, and staying in hall 2 earns 8. Moving on evening 1 is not possible, and moving on evening 2 loses the 8 as well. So the answer is 15.

**Why this example?** The big amount is on the very evening a move would be lost.

### Brute force

Try stay or move on each evening. With 10000 evenings the plans are far too many.

### Optimal

At the end of an evening all that matters is the hall and the number of moves used. Keep `one[u]` and `two[u]`, the best totals in hall 1 and hall 2 after u moves. Each evening, `one[u]` is the larger of staying (old `one[u]` plus x) and arriving (old `two[u - 1]`, earning nothing). Do the same for `two`. Go from large u to small so old values are read. The answer is the largest value in both arrays.

## Writing The Solution

Read the input, call `mostEarned`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:projector-two-halls-dark-eveni-run]]

The time complexity is O(n · k) and the extra space is O(k).

Common mistake: adding tonight's money in the hall that just received the projector.

**A limited resource is one more number in the state.**
