## Problem

**Read a whole number `n` from 1 to 100000. Print its multiplication table from 1 to 10: 10 lines, each in the form `n x i = n*i`, with single spaces around `x` and `=`.**

```text
Input:  7
Output: 7 x 1 = 7
        7 x 2 = 14
        ...
        7 x 10 = 70
```

Here the number of rounds is fixed: always 10. What changes from test to test is the number `n` inside each line. So the loop counter `i` is not `n`. It is a separate variable that walks from 1 to 10, while `n` stays the same the whole time. The other half of the job is printing each line in exactly the right shape.

## Understand The Problem

**Input.** One whole number `n`, the table Kanha wants to say. The starter has already read it into an `int` called `n`.

- Can `n` be 1? **Yes.** The table of 1 is `1 x 1 = 1` up to `1 x 10 = 10`.
- Can `n` be 100000? **Yes.** The last line is `100000 x 10 = 1000000`. That fits easily in an `int`.
- Does the number of lines depend on `n`? **No.** There are always 10 lines.

**Output.** Exactly 10 lines. Line `i` is `n`, a space, the small letter `x`, a space, `i`, a space, `=`, a space, and the product `n * i`.

**Process.** Start `i` at 1. While `i` is at most 10, print the line for `i`, then make `i` 1 bigger.

> **Note:** The letter in each line is a small `x`, not a `*` and not a capital `X`. The judge compares your output letter by letter, so `7 * 1 = 7` or `7 X 1 = 7` is a wrong answer.

## Coming Up With The Solution

Let us say a few tables aloud, the way Dadi makes Kanha practise.

**Example 1:** `7` → `7 x 1 = 7` … `7 x 10 = 70`

Why this example? It is the first sample. It shows the full shape: 10 lines, the counter going 1 to 10, and `n` staying 7 in every line.

**Example 2:** `1` → `1 x 1 = 1` … `1 x 10 = 10`

Why this example? It is the smallest input. Here the product equals the counter on every line, so it is easy to see if the counter starts or ends at the wrong place.

**Example 3:** `100000` → … `100000 x 10 = 1000000`

Why this example? It is the largest input, and it gives the largest product. 1000000 is far below 2147483647, so an `int` is safe. It is always worth checking this before you write the code.

**Example 4:** `12` → `12 x 1 = 12` … `12 x 10 = 120`

Why this example? It is the second sample. The last line is the one that a loop with `i < 10` forgets. If your output ends at `12 x 9 = 108`, the condition is off by one.

**Observations.**

- The counter starts at 1, because the first line is `n x 1`.
- The last line is `n x 10`, so the loop must still run when `i` is 10. The condition is `i <= 10`.
- `n` must not change inside the loop. Only `i` changes.
- The product is worked out fresh in each line as `n * i`. You do not need to store it.

### Brute force

A child often builds a table by adding, not multiplying: 7, then 7 + 7 = 14, then 14 + 7 = 21.

```text
READ n
value ← 0
i ← 1
WHILE i <= 10:
    value ← value + n
    PRINT n, "x", i, "=", value
    i ← i + 1
```

After round `i`, `value` holds `n` added `i` times, which is `n * i`. It is correct, and it is a nice check that you understand what a table is. But it needs one more variable that must start at the right value.

### Optimal

Multiply directly in each line:

```text
READ n
i ← 1
WHILE i <= 10:
    PRINT n, "x", i, "=", n * i
    i ← i + 1
```

Both ways do 10 rounds. The second has one variable less, so there is one less thing to get wrong.

**A wrong turn: `i < 10`.** "Up to 10" is easy to type as `i < 10`. But then, when `i` is 10, the check `10 < 10` is false, and the last line never prints. The output has 9 lines, from `n x 1` to `n x 9`. It looks complete at a glance, which is what makes this bug dangerous.

**Another wrong turn: starting at 0.** Some learners start every counter at 0 by habit. With `i = 0` and `i < 10`, the loop prints `7 x 0 = 0` first and stops at `7 x 9 = 63`. There are still 10 lines, but the first one is not part of the table, and the last one is missing.

> **Note:** A quick way to check any counting loop: write down the first value of `i` and the last value for which the body runs. Here they must be 1 and 10. Count them: 10 - 1 + 1 = 10 rounds.

## Writing The Solution

Check these before you submit:

- Does `i` start at 1?
- Is the condition `i <= 10`, not `i < 10`?
- Does `i` grow by 1 inside the loop?
- Does `n` stay the same inside the loop?
- Is each line exactly `n x i = n*i`, with a small `x` and single spaces?
- Is each line ended with a newline, so that there are 10 separate lines?

[[code-tabs]]

In C, the whole line fits in one `printf` with 3 `%d`. In Python, `print(n, "x", i, "=", n * i)` would also give single spaces, because `print` puts one space between its pieces. The Python tab joins `str` pieces instead, so every space you print is in plain sight.

## Testing / Reflection

Let us dry-run the code on the first sample, `7`.

[[visual:table-dry-run]]

| i | i <= 10? | line printed |
|---|---|---|
| 1 | yes | `7 x 1 = 7` |
| 2 | yes | `7 x 2 = 14` |
| 3 | yes | `7 x 3 = 21` |
| … | yes | … |
| 10 | yes | `7 x 10 = 70` |
| 11 | no | loop ends |

The body runs for `i` = 1 to 10, so exactly 10 lines are printed. The check runs 11 times: 10 times it says yes, and once it says no.

**What is the time complexity?** O(1): always 10 rounds, whatever `n` is. The size of `n` does not change the work.

**What is the space complexity?** O(1): just `n` and `i`.

**Interesting observations.**

- A loop's condition is checked one more time than its body runs. The last check is the one that says stop.
- The counter and the data are different things. Here `i` counts rounds, and `n` is the data. Many later loops have this same split.
- Every product is `n` more than the one above it. The brute force uses exactly this fact.

**Common mistakes.**

- Writing `i < 10`, so the line for 10 is lost.
- Starting `i` at 0, so a `n x 0 = 0` line appears.
- Using `n` as the counter and changing it, so the products are wrong.
- Writing `*` or `X` instead of a small `x`.
- Missing a space, like `7x1 = 7`, or adding one too many.
- Forgetting `i++`, so the first line prints forever and the judge says Time Limit Exceeded.

> **Note:** For a fixed number of rounds, like 10, the loop does not depend on the input size. That is why the time is O(1) even though there is a loop.

**Related problems.** `countdown-liftoff` also prints one line per round, but its number of rounds comes from the input. `even-numbers-up-to` prints many numbers on one line and has to handle the spaces between them.

**Interview follow-up.** How would you print the table up to `m` instead of 10, where `m` is read from the input? Only the condition changes, to `i <= m`. Then think about size: if `n` and `m` can both reach 100000, the product reaches 10^10, and the line needs `long long` / `long`.

**Use a separate counter that starts at 1 and runs while `i <= 10`, keep `n` fixed, and print every line in exactly the shape the problem asks for.**
