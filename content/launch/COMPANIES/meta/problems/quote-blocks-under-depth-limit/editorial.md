## Problem

**Delete the fewest characters so that the brackets match and are never more than k deep.**

```text
Input    Output
6 1      2
(()())
```

With limit 1 the second `(` cannot be kept. The `)` after it then closes the first block, one more pair follows, and the last `)` has nothing to close.

## Understand The Problem

- `k` limits how many blocks are open at once, not how many blocks there are.
- Matching is decided on the message that stays, so old partners can change.
- With `k = 0` every bracket must go.

> **Note:** Because partners can change, matching first and cutting the deep pairs afterwards deletes too much.

## Coming Up With The Solution

### Example 1: three replies inside one quote

Take `(()()())` with k = 1. Matching first gives three inner pairs at depth 2, so it would delete 6. But keeping the first `(`, then its next `)`, then two more pairs deletes only 2.

**Why this example?** It separates the two ideas: cutting deep pairs and building the result from left to right.

### Brute force

For every possible number of open blocks, keep the fewest deletions so far. With k and n near 200000 this is billions of steps.

### Optimal

Keep one counter of open blocks. Take a `(` if the counter is below `k`, take a `)` if the counter is above 0, else delete it. Openings still open at the end are deleted too. No choice can keep more: a bracket is refused only when keeping it is impossible.

## Writing The Solution

Read the input, call `fewestDeletes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:quote-blocks-under-depth-limit-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: finding all matched pairs first and then removing the ones deeper than k.

**Under a depth limit, build the answer from the left instead of repairing a full matching.**
