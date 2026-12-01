## Problem

**Yashoda has `n` rows of chairs with `m` chairs in each row (1 ≤ n, m ≤ 3000). The chair in row `i` at place `j` gets `i × j` marigolds. Print the total number of marigolds. Use an outer loop for the rows, an inner loop for the places, and a 64-bit total.**

```text
Input:  2 3
Output: 18
```

This is the first problem of the chapter, and it is the cleanest picture of 2 loops, one inside the other. The outer loop picks a row. For that one row, the inner loop walks along every chair. Then the outer loop moves to the next row, and the inner loop starts again from chair 1.

## Understand The Problem

**Input.** 2 whole numbers `n` and `m`, already read for you.

- Is the grid always square? **No.** `n` and `m` can be different, as in `2 3` or `300 2`. The rows have `m` chairs each, not `n`.
- How many chairs are there? `n × m`, at most 3000 × 3000 = 9 × 10^6. Visiting each one takes well under a second.
- How big can the total get? For `3000 3000` it is 20263502250000, about 2 × 10^13. A 32-bit `int` stops at 2147483647, about 2 × 10^9. So the total needs a 64-bit variable.
- Can a single chair overflow? No. The biggest chair gets 3000 × 3000 = 9 × 10^6 flowers, which fits in an `int` easily. Only the total is big.

**Output.** 1 line with the total.

> **Note:** Ask "how big can the answer get?" before you choose a type. Here every single number is small, but adding 9 × 10^6 of them makes a very big total.

## Coming Up With The Solution

Think about how Yashoda would really count. She stands at row 1 and walks from chair 1 to chair `m`, adding flowers as she goes. Then she goes to row 2 and walks the row again. That walk is the inner loop, and "go to the next row" is the outer loop.

**Example 1:** `2 3` → `18`

Why this example? It is the first sample, and `n` is not `m`. Row 1 gives 1 + 2 + 3 = 6 and row 2 gives 2 + 4 + 6 = 12. If the inner loop wrongly stopped at `n = 2`, each row would have 2 chairs and the answer would be 3 + 6 = 9.

**Example 2:** `4 1` → `10`

Why this example? It is the second sample. With 1 chair per row, the inner loop runs exactly once in each round of the outer loop. The answer is just 1 + 2 + 3 + 4.

**Example 3:** `5 5` → `225`

Why this example? A square grid, where both loops have the same size. Each row `i` holds `i × 15`, because 1 + 2 + 3 + 4 + 5 = 15, so the total is 15 + 30 + 45 + 60 + 75 = 225. Notice that 225 = 15 × 15.

**Example 4:** `3000 3000` → `20263502250000`

Why this example? It is the biggest input. The total passes 2147483647 when only about a fifth of the rows are done, so an `int` total gives garbage.

| Input | Row totals | Total |
|---|---|---|
| 2 3 | 6, 12 | 18 |
| 4 1 | 1, 2, 3, 4 | 10 |
| 5 5 | 15, 30, 45, 60, 75 | 225 |

**Observations.**

- Every row total is `i` times the same sum 1 + 2 + ... + m. Row 2 is exactly 2 times row 1.
- The order of adding does not matter. Rows first or columns first, the total is the same.
- The total is created once and only grows. It is never reset.

### Brute force

Visit every chair. This is the method the problem asks for, and it is fast enough: 9 × 10^6 additions at most.

```text
READ n, m
total ← 0                      (64-bit)
FOR i FROM 1 TO n:
    FOR j FROM 1 TO m:
        total ← total + i × j
PRINT total
```

The inner loop runs completely for every `i`. So the line `total ← total + i × j` runs `n × m` times in all.

### Optimal

Use the first observation. Row `i` holds `i × S`, where `S = 1 + 2 + ... + m = m(m + 1) / 2`. Adding all the rows gives `(1 + 2 + ... + n) × S`, which is

```text
total = n(n + 1) / 2 × m(m + 1) / 2
```

For `2 3`: 3 × 6 = 18. For `3000 3000`: 4501500 × 4501500 = 20263502250000. It needs no loop at all, and it makes a great check for your loop answer. But the point of this chapter is the loop inside a loop, so the code below uses the 2 loops.

**A wrong turn: resetting the total in the wrong place.** Some people write `total = 0` at the top of the outer loop, "to start each row fresh". But then each new row throws away all the rows before it. For `2 3` the program prints 12, the last row only. A line inside the outer loop runs once per row; a line before both loops runs once in all. The total must be the second kind.

> **Note:** For every line in a nested loop, ask "how many times does this run?" Before both loops: once. In the outer loop: `n` times. In the inner loop: `n × m` times.

## Writing The Solution

Check these before you submit:

- Is `total` a 64-bit type (`long long` in C and C++, `long` in Java)?
- Is `total = 0` written once, before both loops?
- Does the outer loop run `i` from 1 to `n`, with `<=`?
- Does the inner loop run `j` from 1 to `m`, not to `n`?
- Is the print after both loops, not inside them?
- Do `2 3` and `4 1` print 18 and 10?

In C, print a `long long` with `%lld`. In JavaScript a normal Number is fine, because 2 × 10^13 is far below 2^53.

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `2 3`.

[[visual:grid-product-dry-run]]

| i | j | i × j | total |
|---|---|---|---|
| 1 | 1 | 1 | 1 |
| 1 | 2 | 2 | 3 |
| 1 | 3 | 3 | 6 |
| 2 | 1 | 2 | 8 |
| 2 | 2 | 4 | 12 |
| 2 | 3 | 6 | 18 |

The program prints `18`. See how `j` goes back to 1 when `i` becomes 2: the inner loop starts again for each row.

**What is the time complexity?** The inner line runs `n × m` times, so the time is O(n × m). At most that is 9 × 10^6 steps, which takes well under a second even in Python. The shortcut is O(1).

**What is the space complexity?** O(1): just `n`, `m`, `i`, `j` and the total.

**Interesting observations.**

- The total for `n m` equals the total for `m n`. Swapping rows and places does not change the sum.
- The total is always a product of 2 triangle numbers, like 1, 3, 6, 10, 15.

**Common mistakes.**

- An `int` total, which wraps around for big grids.
- The inner loop stopping at `n` instead of `m`. It passes every square test and fails the rest.
- `total = 0` inside the outer loop, so only the last row counts.
- Printing inside the inner loop, which prints a running total on every chair.

> **Note:** Always test a grid where `n` and `m` are different. A square grid hides any mix-up between the 2 sizes.

**Related problems.** `sum-of-squares-for` adds over 1 loop. `row-sums-times-table` prints a total for each row instead of 1 grand total. `triplets-fixed-sum` uses 2 loops to count choices.

**Interview follow-up.** What if each chair got `i + j` flowers instead? The loop stays the same with `i + j` inside. For a shortcut, each of the `m` places in row `i` adds `i` once, and each row adds 1 + 2 + ... + m once, so the total is `m × n(n + 1) / 2 + n × m(m + 1) / 2`.

**Create the total once before both loops, add `i × j` in the inner loop that runs to `m`, and keep the total in a 64-bit variable.**
