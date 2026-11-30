## Problem

**The courtyard has `n × n` tiles (1 ≤ n ≤ 2000), and tile `(i, j)` shows `(i × j) % 10`. Add the digits on the 2 diagonals, `i = j` and `i + j = n + 1`, and count the centre tile once when `n` is odd.**

```text
Input:  3
Output: 20
```

This is a classic grid job for 2 nested loops. The outer loop picks a row. The inner loop walks every column of that row. Together they visit every tile exactly once, and for each tile we ask one question: is a rope on it?

## Understand The Problem

**Input.** One whole number `n`, already read for you.

Let us draw the grid for `n = 3`. Row `i`, column `j` holds the last digit of `i × j`:

| i \ j | 1 | 2 | 3 |
|---|---|---|---|
| 1 | 1 | 2 | 3 |
| 2 | 2 | 4 | 6 |
| 3 | 3 | 6 | 9 |

- The first rope is on `(1, 1)`, `(2, 2)` and `(3, 3)`: the digits 1, 4 and 9.
- The second rope is on `(1, 3)`, `(2, 2)` and `(3, 1)`: the digits 3, 4 and 3. Check the rule: `1 + 3 = 4`, `2 + 2 = 4`, `3 + 1 = 4`, and `n + 1 = 4`.
- The tile `(2, 2)` is on both ropes.

**Output.** One number: `1 + 4 + 9 + 3 + 3 = 20`. The 4 is added only once.

> **Note:** Why is the rule `i + j = n + 1` and not `i + j = n`? Because we count from 1. The top-right tile is `(1, n)`, and `1 + n = n + 1`. If we counted from 0, the rule would be `i + j = n − 1`. Always check the rule on the corner tile.

## Coming Up With The Solution

The lesson's grid pattern fits directly. The outer loop is `i` from 1 to `n`. The inner loop is `j` from 1 to `n`. Inside, the tile digit is `(i * j) % 10`. We add it only when the tile is on a rope.

**Example 1:** `3` → `20`

Why this example? It is the first sample, and `n` is odd. The 2 ropes meet on `(2, 2)`. It shows why the centre must be counted once: 14 from the first rope plus 10 from the second is 24, and 24 − 4 = 20.

**Example 2:** `4` → `40`

Why this example? It is the second sample, and `n` is even. The ropes cross between tiles, so no tile is shared. Also, `4 × 4 = 16`, so the tile shows 6, not 16. The `% 10` matters.

**Example 3:** `1` → `1`

Why this example? It is the smallest grid. The only tile `(1, 1)` is the top-left, the top-right and the centre all at once. A program that adds it 2 times prints 2.

**Example 4:** `2` → `9`

Why this example? Every tile is under a rope: `(1, 1)` and `(2, 2)` under the first, `(1, 2)` and `(2, 1)` under the second. The answer is `1 + 4 + 2 + 2 = 9`, the sum of the whole grid.

**Observations.**

- In each row, at most 2 tiles are under a rope: `(i, i)` and `(i, n + 1 − i)`. They are the same tile only when `i = n + 1 − i`, which means `n` is odd and `i` is the middle row.
- So at most `2n` tiles count, and each digit is at most 9. The answer is at most 36000. An `int` is plenty.
- The loops visit `n × n` tiles. For `n = 2000` that is 4 × 10^6 checks, which is quick even in Python.

### Brute force

Here the "brute" is the other way round: it is shorter work, but it needs one extra fix. It does not visit every tile. In row `i` it adds the 2 rope tiles straight away, `(i, i)` and `(i, n + 1 − i)`. Then, if `n` is odd, it takes the centre digit away once, because both ropes added it.

```text
READ n
total ← 0
FOR i FROM 1 TO n:
    total ← total + (i × i) MOD 10
    total ← total + (i × (n + 1 − i)) MOD 10
IF n is odd THEN
    c ← (n + 1) / 2
    total ← total − (c × c) MOD 10
PRINT total
```

It is a good check, because it handles the centre in a completely different way: by subtracting, not by a combined condition. It runs in O(n), but it is easy to forget the fix.

### Optimal

```text
READ n
total ← 0
FOR i FROM 1 TO n:
    FOR j FROM 1 TO n:
        IF i = j OR i + j = n + 1 THEN
            total ← total + (i × j) MOD 10
PRINT total
```

The single `IF` with `OR` is the key. A tile on both ropes passes the condition once, so its digit is added once. No fix is needed afterwards.

**A wrong turn: 2 separate checks.** It feels natural to write one `if` for each rope:

```text
IF i = j THEN add the digit
IF i + j = n + 1 THEN add the digit
```

Each check is right on its own. But the centre tile passes both, so it is added 2 times. For 3 you get 24, for 7 you get 74 instead of 68. If you want 2 checks, use `else if` for the second one.

**Another wrong turn: the rule `j = n − i`.** This is the off-by-one from counting from 0. For `n = 3` it picks `(1, 2)` and `(2, 1)`, and in row 3 it wants `j = 0`, which does not exist. The answer becomes 18.

> **Note:** The method with 2 nested loops is slower than the one-loop method: O(n²) against O(n). Here both are fast enough. We use the nested loops because they show the grid plainly, and the condition does the centre rule for free.

## Writing The Solution

Check these before you submit:

- Does `i` go from 1 to `n`, and `j` from 1 to `n`, both with `<=`?
- Does the inner loop use `j` in its start, check and update?
- Is the condition `i == j || i + j == n + 1`, in one `if`?
- Do you add `(i * j) % 10`, not `i * j`?
- Is `total` set to 0 once, before the outer loop?
- Do `3`, `4` and `1` print `20`, `40` and `1`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `3`.

[[visual:diagonal-dry-run]]

| Tile (i, j) | On a rope? | Digit | total |
|---|---|---|---|
| (1, 1) | yes, i = j | 1 | 1 |
| (1, 2) | no | - | 1 |
| (1, 3) | yes, i + j = 4 | 3 | 4 |
| (2, 2) | yes, both | 4 | 8 |
| (3, 1) | yes, i + j = 4 | 3 | 11 |
| (3, 3) | yes, i = j | 9 | 20 |

The tiles not shown are not on a rope. The program prints `20`.

**What is the time complexity?** The inner loop runs `n` times for each of the `n` rows, so the check runs `n × n` times: O(n²). For `n = 2000` that is 4 × 10^6 quick checks.

**What is the space complexity?** O(1): just `n`, `i`, `j` and `total`. We never store the grid; we work out each digit when we need it.

**Interesting observations.**

- The grid is never stored. Each digit is made from `i` and `j` on the spot. Many grid problems work like this.
- When the centre tile shows 0, as for `n = 19` with `10 × 10 = 100`, counting it 2 times gives the right answer by luck. Tests must use other odd `n` too.

**Common mistakes.**

- 2 separate `if` checks, so the centre tile is added 2 times.
- The second rope as `j == n - i`, which is 1 tile off.
- Forgetting `% 10`, so the tile `(4, 4)` adds 16.
- Setting `total = 0` inside the outer loop, so only the last row is counted.
- Using `i` in the inner loop update, so the loop never ends.

> **Note:** When 2 conditions can be true for the same item and you want to count it once, join them with `||` in a single `if`. This idea comes back whenever 2 lists or 2 shapes overlap.

**Related problems.** `product-grid-print` prints a whole grid with the same 2 loops. `checkerboard-grid` decides each cell from `i` and `j`, as we do here.

**Interview follow-up.** Can you do it with one loop? Yes: in row `i`, add `(i, i)` and `(i, n + 1 − i)`, and subtract the centre once when `n` is odd. That is the brute here, and it runs in O(n). In an interview, say which tiles you skip and why it is safe.

**Visit every tile with 2 loops, test `i == j || i + j == n + 1` in one `if`, and the shared centre tile is counted once by itself.**
