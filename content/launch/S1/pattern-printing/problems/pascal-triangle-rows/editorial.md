## Problem

**Sharmistha prints the first `n` rows of Pascal's triangle, also called the Meru Prastara (1 ≤ n ≤ 40). Row `r` starts with 1, and each next number is `previous × (r − k) / (k + 1)`. The numbers are separated by single spaces, and every row starts at the left edge.**

```text
Input:  5
Output: 1
        1 1
        1 2 1
        1 3 3 1
        1 4 6 4 1
```

Every pattern so far printed something you could see at once: a star, a digit, a space. Here each number must be **computed**, and it is computed from the number just before it. So the inner loop carries a value from step to step. Two traps wait: the order of `×` and `/`, and the size of the numbers.

## Understand The Problem

**Input.** One line with `n`. The starter has already read it.

- Which rows are printed? Rows 0 to `n - 1`, so `n` lines.
- How many numbers does row `r` have? `r + 1`. Row 0 has just `1`.
- How is the number at place `k + 1` found? From the number at place `k`: multiply by `r - k`, then divide by `k + 1`.
- Is the division exact? **Yes**, if you multiply first. The product is always a multiple of `k + 1`.
- How big do the numbers get? The middle of row 39 is 68923264410. A 32-bit `int` holds only up to 2147483647.
- Are there spaces at the start of a row? **No.** Every row is left aligned. There is exactly one space between 2 numbers.

**Output.** `n` lines, line `r + 1` holding row `r`.

> **Note:** "Left aligned" makes this easier than a centred triangle: there is no space loop at all. The only spaces are the ones between numbers.

## Coming Up With The Solution

The outer loop walks over the rows: `r` from 0 to `n - 1`. In each row, start a value `v = 1` and print it. Then the inner loop runs `k` from 0 to `r - 1`. Each step turns `v` into the next number of the row, and prints a space and then `v`. After the inner loop, print a line break.

Why does the rule work? The number at place `k` of row `r` counts the ways to choose `k` things out of `r`. Going from `k` to `k + 1`, one more choice is made: there are `r - k` things left to pick from, and the `k + 1` chosen things can come in any order, so we divide by `k + 1`. You do not need this reason to write the code, but it tells you why the division always comes out even.

**Example 1:** `n = 5` → the last row is `1 4 6 4 1`

Why this example? It is the first sample. Row 4 shows the rule step by step: 1 × 4 / 1 = 4, 4 × 3 / 2 = 6, 6 × 2 / 3 = 4, 4 × 1 / 4 = 1.

**Example 2:** `n = 7` → rows 5 and 6 are `1 5 10 10 5 1` and `1 6 15 20 15 6 1`

Why this example? It is the second sample. In row 5 the step 5 × 4 / 2 needs the multiply first: 5 / 2 would be 2 in whole numbers, and 2 × 4 = 8 is wrong.

**Example 3:** `n = 1` → `1`

Why this example? Row 0 has no inner steps at all. The loop from 0 to `r - 1 = -1` runs 0 times, and only the starting 1 is printed.

**Example 4:** `n = 40` → the middle of the last row is 68923264410

Why this example? It is the largest input. The numbers pass 2^31 − 1, and on the way the product `v × (r − k)` reaches about 1.4 × 10^12. Only a 64-bit type gets this right.

| Step k | v before | × (r − k) | / (k + 1) | v after |
|---|---|---|---|---|
| 0 | 1 | × 4 = 4 | / 1 = 4 | 4 |
| 1 | 4 | × 3 = 12 | / 2 = 6 | 6 |
| 2 | 6 | × 2 = 12 | / 3 = 4 | 4 |
| 3 | 4 | × 1 = 4 | / 4 = 1 | 1 |

The table is row `r = 4`. Look at the products 4, 12, 12, 4: each one divides evenly by `k + 1`.

**Observations.**

- Each row reads the same from both ends, so the second half repeats the first half.
- Each row starts and ends with 1: the last step is always `v × 1 / r`, which brings `r` back to 1.
- The numbers of row `r` add up to 2^r. Row 4: 1 + 4 + 6 + 4 + 1 = 16.

### Brute force

Keep the whole row above in a list. The next row starts with 1, then each number is the sum of the 2 numbers just above it, and it ends with 1. This is the rule most people learn first, and it uses only additions.

```text
READ n
row ← [1]
REPEAT n TIMES:
    PRINT row with spaces between
    next ← [1]
    FOR k FROM 0 TO length(row) - 2:
        add row[k] + row[k + 1] to next
    add 1 to next
    row ← next
```

It is correct and very easy to trust. But it needs a list to hold the row above, and lists come later in the course. The single-value rule does the same work with no list.

### Optimal

```text
READ n
FOR r FROM 0 TO n - 1:
    v ← 1          (64-bit)
    PRINT v
    FOR k FROM 0 TO r - 1:
        v ← v × (r - k) / (k + 1)
        PRINT " " then v
    PRINT a line break
```

**A wrong turn: dividing first.** Writing `v / (k + 1) * (r - k)` looks the same on paper. But in whole-number division, 5 / 2 is 2, and the lost half never comes back. Row 5 becomes `1 5 8 6 2 0`. The rule only works because the **product** is a multiple of `k + 1`; `v` alone often is not.

**Another wrong turn: an `int`.** With `int v`, every row up to 29 is right, so small tests pass. In row 30, the step with `k = 14` computes 145422675 × 16, which is more than 2147483647. The value wraps around, and from there the row is nonsense, sometimes negative.

> **Note:** In C++ and Java, `v * (r - k)` is computed in the type of `v`. If `v` is `long long` or `long`, the product is 64-bit too. If `v` is an `int`, making the result variable bigger afterwards does not help: the overflow already happened.

## Writing The Solution

Check these before you submit:

- Does `r` run from 0 to `n - 1`, so there are `n` lines?
- Does each row start with `v = 1` printed before the inner loop?
- Is the update `v * (r - k) / (k + 1)`, multiply first?
- Is `v` a `long long` (C, C++) or a `long` (Java)? In C, is it printed with `%lld`?
- Is there one space before each number after the first, and none at the start?
- For `n = 7`, is row 6 `1 6 15 20 15 6 1`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `n = 5`.

[[visual:meru-triangle-dry-run]]

| r | Steps k | Values of v | Line |
|---|---|---|---|
| 0 | none | 1 | `1` |
| 1 | 0 | 1, 1 | `1 1` |
| 2 | 0, 1 | 1, 2, 1 | `1 2 1` |
| 3 | 0, 1, 2 | 1, 3, 3, 1 | `1 3 3 1` |
| 4 | 0, 1, 2, 3 | 1, 4, 6, 4, 1 | `1 4 6 4 1` |

Row `r` takes exactly `r` steps, one per number after the first.

**What is the time complexity?** Row `r` does `r` steps, so all the rows together do 0 + 1 + ... + (n − 1) steps, which is O(n^2). For `n = 40` that is 780 steps. The space is O(1): only `v` and the loop counters.

**Interesting observations.**

- In JavaScript a plain `Number` is exact up to about 9 × 10^15. Our largest product is about 1.4 × 10^12, so `Number` is safe here without `BigInt`.
- Row 40 would hold 137846528820 in the middle. With bigger `n`, even 64 bits run out: the product `v * (r - k)` overflows in row 62, and the numbers themselves in row 67.

**Common mistakes.**

- Dividing before multiplying.
- Keeping `v` in an `int`.
- Printing `%d` for a `long long` in C.
- Starting the inner loop at 1 instead of 0, so the formula uses the wrong `k`.
- A space before the first number of a row.

> **Note:** When small tests pass and only the big ones fail, suspect overflow first. Test the largest allowed input by hand or with a quick check before you submit.

**Related problems.** `palindrome-number-pyramid` also prints numbers that rise and fall in each row, but they are plain counters. `checkerboard-grid` computes each cell from `i` and `j`, while here each value comes from the value before it.

**Interview follow-up.** How would you print only row `n - 1`, without the rows above it? Use the same inner loop once, with `r = n - 1`. That is O(n) time, and it is how many programs compute a single "n choose k" value safely.

**Start each row at 1, multiply by `r - k` before dividing by `k + 1`, and keep the value in 64 bits.**
