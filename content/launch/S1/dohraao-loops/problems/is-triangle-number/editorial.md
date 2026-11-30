## Problem

**Lalrinmawii has `n` oranges (1 ≤ n ≤ 10^12). She puts 1 orange in row 1, 2 in row 2, 3 in row 3, and so on. Can she use all `n` oranges and end with a full last row? If `n` = 1 + 2 + … + k for some `k`, print `YES k`. Otherwise print `NO`.**

```text
Input:  10
Output: YES 4
```

This problem mixes two loop ideas. The first is a running total: add 1, then 2, then 3. The second is a `while` loop that stops on a condition, when we do not know in advance how many passes it needs.

## Understand The Problem

**Input.** One whole number `n`, already read for you into a 64-bit variable.

- What is a "full triangle"? Row `i` has exactly `i` oranges, and no row is half filled. So the total is 1 + 2 + … + k. These totals are 1, 3, 6, 10, 15, 21, …
- Can `n` be 1? **Yes.** One row with 1 orange: `YES 1`.
- What about 2? 1 is too few and 1 + 2 = 3 is too many. So 2 gives `NO`.
- How many rows can there be? 1 + 2 + … + k is about k × k / 2. For `n` = 10^12 that makes `k` about 1414213, so the loop runs at most about 1.4 × 10^6 times. That is fast.
- Does the total need 64 bits? **Yes.** It goes up to about 10^12, far above 2^31 − 1. Both `n` and the total must be `long long` (C, C++) or `long` (Java).

**Output.** `YES` and `k` with one space between them, or the word `NO`. Both words are in capital letters.

> **Note:** We do not know how many rows we need before we start. That is the clue for a `while` loop, not a fixed `for` loop: "keep adding rows as long as the total is still below `n`".

## Coming Up With The Solution

Build the triangle one row at a time. Keep `k`, the number of rows, and `total`, the oranges used so far. While `total < n`, add one more row: `k = k + 1`, then `total = total + k`.

The loop stops at the first moment `total` is not below `n`. At that moment there are only two cases:

- `total == n`: the rows used exactly `n` oranges. Print `YES k`.
- `total > n`: with `k − 1` rows there were too few oranges, and with `k` rows too many. Print `NO`.

**Example 1:** `n = 10` → `YES 4`

Why this example? It is the first sample. The totals are 1, 3, 6, 10. The loop stops when `total` becomes 10, which equals `n`, after 4 rows.

**Example 2:** `n = 20` → `NO`

Why this example? It is the second sample. The totals go 1, 3, 6, 10, 15, 21. At 15 there are still 5 oranges left, which is not enough for row 6. At 21 we need 1 more than we have. The total jumps over 20, so the answer is `NO`.

**Example 3:** `n = 1` → `YES 1`

Why this example? It is the smallest input. The loop runs exactly once. Wrong start values, such as `k = 1` with `total = 0`, give a wrong answer right here.

**Example 4:** `n = 999999911791` → `YES 1414213`

Why this example? It is the biggest triangle number that is allowed. The loop runs about 1.4 × 10^6 times and the total is far above 2^31 − 1, so a 32-bit total breaks here.

| Pass | k | total | total < 20? |
|---|---|---|---|
| 1 | 1 | 1 | yes |
| 2 | 2 | 3 | yes |
| 3 | 3 | 6 | yes |
| 4 | 4 | 10 | yes |
| 5 | 5 | 15 | yes |
| 6 | 6 | 21 | no, stop |

**Observations.**

- When the loop stops, `total` is either equal to `n` or bigger than `n`. It is never smaller.
- The answer `k` is the value of `k` at the moment the loop stops. No `+ 1` or `− 1` is needed.
- The loop for `n` = 10^12 does about 1.4 × 10^6 passes, not 10^12. The rows grow, so the total grows fast.

### Brute force

Try `k = 1, 2, 3, …`. For each `k`, work out the sum fresh with the formula k × (k + 1) / 2. Stop at the first `k` whose sum is not below `n`.

```text
READ n
k ← 1
WHILE k × (k + 1) / 2 < n:
    k ← k + 1
IF k × (k + 1) / 2 = n:
    PRINT "YES", k
ELSE:
    PRINT "NO"
```

It gives the same answers. It works the sum out again in every pass instead of adding one row to the old total, and it uses a formula that the running total lets us skip.

### Optimal

```text
READ n                      (64-bit)
k ← 0
total ← 0                   (64-bit)
WHILE total < n:
    k ← k + 1
    total ← total + k
IF total = n:
    PRINT "YES", k
ELSE:
    PRINT "NO"
```

**A wrong turn: `while (total <= n)`.** It looks harmless, but when `total` reaches exactly `n` the loop goes on and adds one more row. Now `total > n` always, and a plain `total == n` check prints `NO` for every input. Some learners then "fix" the check to `total − k == n`. The check is now right, but the printed `k` is one row too many: `n = 10` prints `YES 5`.

**Another wrong turn: an `int` total.** For big `n` the total passes 2147483647 and wraps to a negative number. It stays below `n` forever, so the loop never ends and the program runs out of time.

> **Note:** For a "stop when" loop, write the condition as "keep going while we are not done": here `total < n`. Then the values at the stop are the answer, and you do not need to undo the last pass.

## Writing The Solution

Check these before you submit:

- Are `n`, `k` and `total` all 64-bit (`long long`, `long`)?
- Do `k` and `total` start at 0?
- Is the condition `total < n`, not `total <= n`?
- After the loop, do you compare `total == n`?
- Is the output `YES 4` with one space, and `NO` in capitals?
- Do the samples print `YES 4` and `NO`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:triangle-dry-run]]

| k | total | total < 10? |
|---|---|---|
| 1 | 1 | yes |
| 2 | 3 | yes |
| 3 | 6 | yes |
| 4 | 10 | no, stop |

`total` is 10, the same as `n`, so the program prints `YES 4`.

**What is the time complexity?** O(√n). The total after `k` rows is about k × k / 2, so the loop runs about √(2n) times: at most about 1.4 × 10^6 passes for `n` = 10^12. That takes well under a second, even in Python. The brute force has the same number of passes, with more work in each.

**What is the space complexity?** O(1): `n`, `k` and `total`.

**Interesting observations.**

- These sums 1, 3, 6, 10, 15 are called triangle numbers, because the oranges form a triangle.
- Between two triangle numbers there is a long gap of `NO`s. The gap after row `k` has `k` numbers in it, so most inputs print `NO`.

**Common mistakes.**

- Using `total <= n` and then printing a `k` that is one too big.
- Keeping `total` in an `int`, so the loop never stops for big `n`.
- Printing `YES` without `k`, or `Yes` in the wrong case.
- Starting with `k = 1` and `total = 0`, which skips row 1.

> **Note:** Check a "stop when" loop on the smallest input and on one where the total jumps over `n`. Here those are `n = 1` and `n = 2`.

**Related problems.** `sum-first-n-while` adds 1 to `n` with a `while` loop. `add-until-limit` stops a running total at a limit with `break`. `first-power-over-limit` also counts passes until a value crosses a limit.

**Interview follow-up.** Can you answer without the loop? Yes: `n` is a triangle number exactly when 8n + 1 is a perfect square, and then k = (√(8n + 1) − 1) / 2. That is O(1), but it needs an exact integer square root, which is easy to get wrong with floating point.

**Grow the total one row at a time while `total < n`, keep it in 64 bits, and after the loop print `YES k` only if `total == n`.**
