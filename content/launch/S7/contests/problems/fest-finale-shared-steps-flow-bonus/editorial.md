## Problem

**Find the highest scoring common subsequence, where neighbours that were neighbours in both strings earn a bonus.**

```text
Input      Output
3          9
abcxy
axbycabc
```

With d = 3 the block a, b, c, found at the end of b, scores 9. Other finales of the same length have fewer flows.

## Understand The Problem

- A step always gives 1 point, so more steps never hurt on their own.
- A flow needs the two steps to be adjacent in both lists, not only in one.
- With `d = 0` this is the ordinary longest common subsequence.

> **Note:** The longest finale is not always the best one, because a short block with a large bonus can beat it.

## Coming Up With The Solution

### Example 1: two blocks against one long chain

Take `ab` inside `abpqr` and `pxqxrxab` with d = 10. The chain p, q, r scores 3. The block a, b scores 2 + 10 = 12.

**Why this example?** It shows that counting flows after finding one longest list cannot work.

### Brute force

Try every way of matching letters in order and score each. The number of ways is exponential.

### Optimal

For prefixes ending at positions i and j keep `best`, the largest score using only these prefixes, and `tied`, the largest score whose last match is exactly i with j. When the two letters are equal, the new match either follows any finale of the shorter prefixes, giving `best + 1`, or follows a match at exactly the previous positions, giving `tied + 1 + d`. Then `best` is the largest of the value above, the value to the left and `tied`. Two rows are enough.

## Writing The Solution

Read the input, call `bestShow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fest-finale-shared-steps-flow-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: remembering one number per cell, with a mark saying whether it ended in a match. A lower score that ended in a match can win later.

**When the next gain depends on how you ended, keep a separate best for that ending.**
