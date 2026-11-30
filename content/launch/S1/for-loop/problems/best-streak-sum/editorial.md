## Problem

**Dimpy has the profit or loss of her juice stall for `n` days (1 ≤ n ≤ 10^5, each from −10^9 to 10^9). Print the largest sum of a non-empty block of consecutive days. Use one loop that keeps "the best sum of a block that ends today", in 64 bits.**

```text
Input:  7
        -3 5 -2 6 -10 4 3
Output: 9
```

This is the hardest problem of the chapter, and a famous one. There are about `n × n / 2` blocks, far too many to try. The trick is to ask a smaller question for each day, and to build today's answer from yesterday's.

## Understand The Problem

**Input.** The first line has `n`, and the starter has already read it. The second line has the `n` results, day 1 first. A positive number is a profit and a negative number is a loss. You read them yourself, one by one, inside the loop.

- Can `n` be 1? **Yes.** Then the only block is that one day, and the answer is its value, even if it is negative.
- Can every day be a loss? **Yes.** The block must still have at least 1 day, so the answer is the smallest loss, like −2. It is **not** 0.
- How big can the sum be? Up to 10^5 × 10^9 = 10^14. That needs `long long` (or `long` in Java).

**Output.** One whole number: the largest block sum.

> **Note:** "Non-empty" is the rule that decides the all-loss case. An empty block would have sum 0, but it is not allowed, so the answer can be negative.

## Coming Up With The Solution

For each day, ask: **what is the best sum of a block that ends today?** Call it `cur`. A block that ends today either starts today (sum `x`), or it is a block that ended yesterday, plus today (sum `cur + x`). The best of yesterday's blocks has sum `cur`. So:

- if yesterday's `cur` is positive, adding today to it helps: `cur = cur + x`;
- otherwise yesterday only drags us down, so start fresh: `cur = x`.

The answer is the biggest `cur` over all days. Keep it in `best`. Start `cur` at 0 (so day 1 starts fresh) and `best` below any one day's value, at −1000000001.

**Example 1:** `-3 5 -2 6 -10 4 3` → `9`

Why this example? It is the first sample. The best block is `5 -2 6`. It holds a loss inside, because the 2 profits around it are worth more. Just adding the profit days (5 + 6 + 4 + 3 = 18) is wrong: the −10 sits between 6 and 4, so no block can hold all 4 profits without it.

**Example 2:** `-7 -2 -9 -4` → `-2`

Why this example? It is the second sample, and every day is a loss. The best block is the single day −2. A code that allows an empty block prints 0, and a code that "drops negative blocks to 0" makes the same mistake.

**Example 3:** `2 -1 2` → `3`

Why this example? The loss in the middle is small. After day 2, `cur` is 2 − 1 = 1, still positive, so day 3 extends it to 3. The block `2 -1 2` beats each single day.

**Example 4:** `1000000000 1000000000 1000000000` → `3000000000`

Why this example? The sum 3000000000 is past the `int` limit of 2147483647. An `int` `cur` wraps around to a negative number, and the code prints 2000000000 or less. With `long long` it is fine.

| Day | x | cur > 0? | cur | best |
|---|---|---|---|---|
| 1 | −3 | no (0) | −3 | −3 |
| 2 | 5 | no | 5 | 5 |
| 3 | −2 | yes | 3 | 5 |
| 4 | 6 | yes | 9 | 9 |
| 5 | −10 | yes | −1 | 9 |
| 6 | 4 | no | 4 | 9 |
| 7 | 3 | yes | 7 | 9 |

**Observations.**

- `cur` never needs the whole past. Yesterday's best block is enough to build today's.
- A block that ended with a negative sum (or 0) is never worth keeping. That is why `cur ≤ 0` means "start fresh".
- `best` updates in every round, so a block in the middle is not lost when later days are worse.

### Brute force

Try every block: for each start day, extend the end day one by one and add as you go.

```text
READ n and the n results
best ← none
FOR s FROM 1 TO n:
    total ← 0
    FOR e FROM s TO n:
        total ← total + value[e]
        IF best is none OR total > best THEN best ← total
PRINT best
```

It never misses a block, so it is a good check. But it does about `n × n / 2` additions, 5 × 10^9 for `n = 10^5`. It also uses a list and a loop inside a loop, from later chapters.

### Optimal

```text
READ n
cur ← 0, best ← −1000000001
FOR i FROM 1 TO n:
    READ x
    IF cur > 0 THEN cur ← cur + x
    ELSE cur ← x
    IF cur > best THEN best ← cur
PRINT best
```

**A wrong turn: allowing an empty block.** A well-known short version writes `cur = cur + x`, then `if cur < 0: cur = 0`, with `best` starting at 0. It works when some day is positive. But for `-7 -2 -9 -4` it prints 0, the sum of no days at all. Our version never sets `cur` to 0; it sets it to a real day `x`.

**Another wrong turn: `int` sums.** Each day fits in an `int`, so it is tempting to use `int` for `cur` and `best` too. But 3 days of 10^9 already pass the limit. Every box that holds a sum must be 64-bit.

> **Note:** "If yesterday's block is positive, extend it; else start fresh today" is the whole idea. It is the same as `cur = max(x, cur + x)`, written with an `if`.

## Writing The Solution

Check these before you submit:

- Are `cur`, `best` and the values 64-bit (`long long`, or `long` in Java)?
- Does `cur` start at 0 and `best` below −10^9?
- Do you extend only when `cur > 0`, and otherwise set `cur = x`?
- Do you update `best` in every round?
- Does `-7 -2 -9 -4` print −2, not 0?
- Does the first sample print 9, not 18?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `-3 5 -2 6 -10 4 3`.

[[visual:streak-sum-dry-run]]

| Step | x | Action | cur | best |
|---|---|---|---|---|
| day 1 | −3 | fresh | −3 | −3 |
| day 2 | 5 | fresh | 5 | 5 |
| day 4 | 6 | extend | 9 | 9 |
| day 5 | −10 | extend | −1 | 9 |
| day 6 | 4 | fresh | 4 | 9 |
| day 7 | 3 | extend | 7 | 9 |

After the loop `best` is 9, and 9 is printed.

**What is the time complexity?** O(n): one loop, 2 checks per day. The brute force is O(n²).

**What is the space complexity?** O(1): just `cur`, `best` and `x`.

**Interesting observations.**

- On day 5 the block `5 -2 6 -10` has sum −1. It is kept for one more round, but because it is not positive, day 6 starts fresh. A negative past is dropped at the very next step.
- This loop is often called Kadane's idea. You already used its shape in `longest-rising-run`: a value for "the best ending today", and a `best` over all days.

**Common mistakes.**

- Allowing an empty block, so an all-loss list prints 0.
- `int` sums, which overflow for big profits.
- Adding every profit day, which ignores the losses between them.
- Starting `best` at 0 instead of below −10^9.
- Updating `best` only at the end, so a good block in the middle is lost.

> **Note:** Test an all-negative list and a list of big values. The first catches the empty block, and the second catches `int` sums.

**Related problems.** `longest-rising-run` keeps "the best run that ends today" in the same way, for lengths instead of sums. `smallest-and-largest-of-n` keeps 2 running values over a loop, the simpler cousin of this pattern.

**Interview follow-up.** How would you also print the first and last day of the best block? Keep a box `start` that becomes `i` whenever `cur` starts fresh. When `cur` beats `best`, save `bestStart = start` and `bestEnd = i`. The loop stays one pass.

**Build today's best block from yesterday's: extend `cur` when it is positive, else start fresh at `x`; keep the biggest `cur` in a 64-bit `best` that starts below every value, never at 0.**
