## Problem

**Ritwik has the visitor count of a Hampi ticket counter for `n` days (1 ≤ n ≤ 10^5, each count from 0 to 10^9). Print the length of the longest block of consecutive days where each count is strictly bigger than the one before. Use one loop.**

```text
Input:  8
        120 150 90 95 140 160 80 100
Output: 4
```

This is a stretch problem. The loop has to look at 2 things at once: the day before (to see if the run goes on) and the best run so far (to remember the answer). Each round updates the current run, and then the best.

## Understand The Problem

**Input.** The first line has `n`, and the starter has already read it. The second line has the `n` counts, day 1 first. You read them yourself, one by one, inside the loop.

- Can `n` be 1? **Yes.** One day alone is a block of length 1, so the answer is 1.
- What about equal counts? `300 300` is **not** rising, because 300 is not strictly bigger than 300. Each of these days is a block of length 1 on its own.
- Can the answer be `n`? **Yes**, when every day beats the day before.
- Is the answer ever 0? No. There is always at least 1 day, so the answer is at least 1.

**Output.** One whole number: the length of the longest rising block.

> **Note:** "Strictly bigger" means `>`, not `>=`. A day with the same count as yesterday breaks the run.

## Coming Up With The Solution

Walk through the days and keep 3 boxes:

- `prev`: yesterday's count.
- `run`: the length of the rising block that ends today.
- `best`: the longest block seen so far.

For today's count `x`: if `x > prev`, today extends yesterday's block, so `run` grows by 1. Otherwise a new block starts today, and `run` becomes 1, not 0, because today itself is in it. After that, if `run > best`, save it. Then today becomes `prev` for tomorrow.

Before day 1, `prev` must be lower than every count, so that day 1 starts a run of 1. The counts are at least 0, so `prev = −1` works.

**Example 1:** `120 150 90 95 140 160 80 100` → `4`

Why this example? It is the first sample, and it has 3 blocks: `120 150` (2 days), `90 95 140 160` (4 days) and `80 100` (2 days). The longest is in the middle, so `best` must hold 4 while the last block is only 2.

**Example 2:** `300 300 250 250 200` → `1`

Why this example? It is the second sample. The counts never rise. The equal pairs (300, 300) and (250, 250) must break the run. With `>=` the code would think `300 300` is a block of 2.

**Example 3:** `1 2 3 4` → `4`

Why this example? The longest block runs to the very last day. If the code saves `best` only when a block breaks, the block here never breaks, and the code prints 0. Saving `best` in every round fixes this.

**Example 4:** `5 3 4` → `2`

Why this example? Day 2 breaks the run, and day 3 extends the new one. If you reset `run` to 0 on a break, day 2 is not counted, and the block `3 4` looks like length 1. Resetting to 1 counts the day that starts the new block.

| Day | x | x > prev? | run | best |
|---|---|---|---|---|
| 1 | 120 | yes | 1 | 1 |
| 2 | 150 | yes | 2 | 2 |
| 3 | 90 | no | 1 | 2 |
| 4 | 95 | yes | 2 | 2 |
| 5 | 140 | yes | 3 | 3 |
| 6 | 160 | yes | 4 | 4 |
| 7 | 80 | no | 1 | 4 |
| 8 | 100 | yes | 2 | 4 |

**Observations.**

- `run` answers one small question: "how long is the rising block that ends today?" It only needs yesterday's count and yesterday's `run`.
- `best` is the biggest `run` over all days. Updating it in every round means the last block is never forgotten.
- A break resets `run` to 1, because a single day is already a block.

### Brute force

From every start day, walk forward while each count beats the one before, and keep the longest walk.

```text
READ n and the n counts
best ← 0
FOR s FROM 1 TO n:
    e ← s
    WHILE e + 1 ≤ n AND count[e + 1] > count[e]: e ← e + 1
    best ← max(best, e − s + 1)
PRINT best
```

It is easy to check by hand. But on a list that rises all the way, it walks about `n × n / 2` steps, about 5 × 10^9 for `n = 10^5`. It also needs a list and a loop inside a loop, which are later chapters.

### Optimal

```text
READ n
prev ← −1, run ← 0, best ← 0
FOR i FROM 1 TO n:
    READ x
    IF x > prev THEN run ← run + 1
    ELSE run ← 1
    IF run > best THEN best ← run
    prev ← x
PRINT best
```

**A wrong turn: `>=` instead of `>`.** Equal counts then keep the run going. For `5 5 5 5 5` the code prints 5, but no day is strictly bigger than the one before, so the answer is 1.

**Another wrong turn: saving `best` only on a break.** It feels natural to write "when the block ends, compare it with `best`". But the last block ends when the loop ends, not on a break. For `1 2 3 4` this code prints 0. Either compare in every round, or compare once more after the loop.

> **Note:** The order inside the loop matters. Update `run` first, then `best`, and only then set `prev = x`. If you set `prev` first, today is compared with itself.

## Writing The Solution

Check these before you submit:

- Do you read each count inside the loop, `n` times in all?
- Does `prev` start below every count (−1), so day 1 starts a run of 1?
- Is the test `x > prev`, strictly?
- On a break, does `run` become 1, not 0?
- Is `best` updated in every round, so the last block counts?
- Do `1 2 3 4` print 4, and `5 5 5 5 5` print 1?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `120 150 90 95 140 160 80 100`.

[[visual:rising-run-dry-run]]

| Step | x | prev before | run | best |
|---|---|---|---|---|
| day 1 | 120 | −1 | 1 | 1 |
| day 2 | 150 | 120 | 2 | 2 |
| day 3 | 90 | 150 | 1 | 2 |
| day 6 | 160 | 140 | 4 | 4 |
| day 8 | 100 | 80 | 2 | 4 |

After the loop `best` is 4, and 4 is printed.

**What is the time complexity?** O(n): one loop, a few checks per day. The brute force is O(n²) in the worst case.

**What is the space complexity?** O(1): just `prev`, `run`, `best` and `x`. The counts are never stored.

**Interesting observations.**

- Changing one sign changes the question. `x < prev` gives the longest falling block, and `x == prev` the longest block of equal days. The 3 boxes stay the same.
- The idea "the best block that ends today" comes back in `juice-stall-best-streak`, where we keep the best sum that ends today instead of the best length.

**Common mistakes.**

- `>=` instead of `>`, so equal days extend the run.
- Updating `best` only when a run breaks, so a run that reaches the last day is lost.
- Resetting `run` to 0 instead of 1.
- Starting `run` at 1 before the loop. Day 1 then grows it to 2, and every answer is 1 too big.
- Setting `prev = x` before the comparison.

> **Note:** Test a list that rises all the way to the end, and a list of equal values. Between them they catch most wrong versions of this loop.

**Related problems.** `best-single-trade` also walks the days in order and keeps one value from the past. `juice-stall-best-streak` uses the same "ends today" idea for sums, with negative numbers in the mix.

**Interview follow-up.** How would you also print the day on which the longest block starts? Keep a box `start` that becomes `i` whenever `run` resets to 1. When `run` beats `best`, also save `bestStart = start`. On a tie, keep the earlier block by using a strict `>`.

**Keep `prev`, `run` and `best`; grow `run` only when `x > prev`, reset it to 1 otherwise, update `best` in every round, and move `prev` to `x` last.**
