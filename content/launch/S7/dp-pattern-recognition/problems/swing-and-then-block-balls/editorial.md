## Problem

**Choose the balls to swing at, so that the total runs are as large as possible.**

```text
Input     Output
4         12
4 6 5 3
1 2 0 0
```

Kiran swings on ball 1, loses ball 2 to rest, and swings on balls 3 and 4. That gives 4 + 5 + 3 = 12.

## Understand The Problem

- A swing on ball `i` blocks exactly the next `rest[i]` balls.
- Blocking by choice costs only that ball's runs.
- The plan is fully known before the first ball.

> **Note:** The rest length is different for every ball, so no fixed pattern works.

## Coming Up With The Solution

### Example 1: one big ball against two small ones

Take runs 8, 5, 5 with rest 2, 0, 0. From ball 3 the best is 5. From ball 2 it is 10. At ball 1, swinging gives 8 and blocking gives 10, so block.

**Why this example?** The largest single ball is not part of the answer, which shows that picking big values first fails.

### Brute force

Try swing and block on every ball. There are about 2^n plans, impossible for 100000 balls.

### Optimal

Let `best[i]` be the most runs from ball `i` to the end. Blocking gives `best[i+1]`. Swinging gives `runs[i] + best[i+rest[i]+1]`, or just `runs[i]` if the rest passes the end. Fill from the last ball to the first. Each ball takes constant time.

## Writing The Solution

Read the input, call `maxRuns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:swing-and-then-block-balls-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: jumping to `i + rest[i]` instead of `i + rest[i] + 1`, which lets him swing while he should still rest.

**When a choice blocks the future, solve from the end.**
