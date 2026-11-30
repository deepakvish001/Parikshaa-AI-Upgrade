## Problem

**You get a start `a` and a step `d` (both from −1000000000 to 1000000000) and a count `c` (1 ≤ c ≤ 50000). Print the first `c` terms a, a + d, a + 2d, … on one line, separated by single spaces. The terms can pass the `int` range, so use 64-bit numbers.**

```text
Input:  5 3 4
Output: 5 8 11 14
```

This is a list that grows by the same step each time. The `for` loop runs once per term. In each round we print the current term and then move it by `d`. The 2 traps are the number of terms and the size of the last one.

## Understand The Problem

**Input.** One line with `a`, `d` and `c`. The starter has already read them.

- Can `d` be negative? **Yes.** Then the stones go back, and the terms get smaller: `10 -4 5` gives `10 6 2 -2 -6`.
- Can `d` be 0? **Yes.** Then every stone is in the same place, and the line has `c` copies of `a`.
- Can `c` be 1? **Yes.** Then the line has only `a`. The step is never used.
- How big can a term get? The last term is a + (c − 1) × d. With `a = 1000000000`, `d = 1000000000` and `c = 50000`, that is about 50000 × 1000000000 = 5 × 10^13. An `int` stops at 2147483647, so we need `long long` (`long` in Java).

**Output.** One line with exactly `c` whole numbers and one space between each pair. Negative terms keep their minus sign.

**Process.** Start `term` at `a`. Repeat `c` times: print `term`, then add `d`.

> **Note:** Count the terms, not the steps. `c` terms have only `c − 1` steps between them. The loop runs `c` rounds and prints one term per round. The last `+ d` happens after the last print and is never shown.

## Coming Up With The Solution

Let us write out a few lists by hand.

**Example 1:** `5 3 4` → `5 8 11 14`

Why this example? It is the first sample. We start at 5 and add 3 three times: 8, 11, 14. That is 4 terms, but only 3 additions. A loop that runs `c − 1` rounds prints `5 8 11` and loses the last stone.

**Example 2:** `10 -4 5` → `10 6 2 -2 -6`

Why this example? It is the second sample. The step is negative, so the terms go down and cross 0. Adding a negative step works just like taking away. Nothing special is needed in the code.

**Example 3:** `7 0 5` → `7 7 7 7 7`

Why this example? With a step of 0 all terms are equal. It checks that you print exactly `c` numbers even when they all look the same.

**Example 4:** `0 1000000000 4` → `0 1000000000 2000000000 3000000000`

Why this example? It is about size. The 4th term is 3000000000, above 2147483647. If you work out `a + i × d` with `int` numbers, the multiplication overflows and you print a wrong, negative number.

Here is the trace of Example 1.

| i | term printed | term after `+ d` |
|---|---|---|
| 1 | 5 | 8 |
| 2 | 8 | 11 |
| 3 | 11 | 14 |
| 4 | 14 | 17 |

The value 17 is made in the last round, but it is never printed.

**Observations.**

- Term number `k` (counting from 1) is a + (k − 1) × d. So you can also use a loop with `i` from 0 to `c − 1` and print `a + i × d`. Both ways are fine, if the numbers are 64-bit.
- Adding `d` each round needs no multiplication at all. Each term is built from the one before it, like a running total that adds the same number every time.
- The terms only go up (if `d > 0`), only go down (if `d < 0`), or stay the same (if `d = 0`).

### Brute force

The most literal way builds each term from scratch. For term number `k`, start at `a` and add `d` exactly `k − 1` times.

```text
READ a, d, c
FOR k FROM 1 TO c:
    t ← a
    REPEAT k − 1 TIMES: t ← t + d
    PRINT t (with a space before it, except the first)
```

This has a loop inside a loop, which comes in a later chapter. It does about `c × c / 2` additions, so for `c = 50000` it is far too slow. It is a good check for small `c`, because it never carries a term from one round to the next.

### Optimal

```text
READ a, d, c
term ← a
FOR i FROM 1 TO c:
    IF i > 1 THEN PRINT " "
    PRINT term
    term ← term + d
PRINT newline
```

The space goes before every term except the first, so there is exactly one space between each pair and none at the start.

**A wrong turn: `i < c`.** Writing `for (int i = 1; i < c; i++)` runs only `c − 1` rounds. For `5 3 4` it prints `5 8 11`. For `c = 1` it prints an empty line. When `i` starts at 1, the test must be `i <= c`. When `i` starts at 0, it must be `i < c`.

**Another wrong turn: `a + i × d` in `int`.** If `a`, `d` and `i` are all `int`, the product `i × d` is an `int` too. For `0 1000000000 4` the last term needs 3 × 1000000000 = 3000000000, which wraps around to −1294967296. Storing the result in a `long` afterwards is too late. The numbers must be 64-bit before the multiplication.

> **Note:** In C, C++ and Java, the type of `x × y` is decided by `x` and `y`, not by the box you put the answer in. `long long t = i * d;` still overflows if `i` and `d` are `int`.

## Writing The Solution

Check these before you submit:

- Are `a`, `d` and `term` 64-bit (`long long`, Java `long`)?
- Does the loop run exactly `c` rounds?
- Is the term printed before `d` is added?
- Is there one space between terms, and all terms on one line?
- Does `c = 1` print just `a`?
- In C, are the terms printed with `%lld`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `5 3 4`.

[[visual:steps-list-dry-run]]

| Step | i | term | line so far |
|---|---|---|---|
| start | – | 5 | – |
| round 1 | 1 | 5 | 5 |
| round 2 | 2 | 8 | 5 8 |
| round 4 | 4 | 14 | 5 8 11 14 |

After 4 rounds the line `5 8 11 14` is printed.

**What is the time complexity?** O(c): one print and one addition per term. The brute force is O(c²).

**What is the space complexity?** O(1) for the numbers: `term` and `i`. (Python and JavaScript collect the parts of the line first, which takes O(c), so they can print once.)

**Interesting observations.**

- A list with a fixed step is called an arithmetic progression. The sum of its `c` terms is `c × (first + last) / 2`, which is a nice formula to meet later.
- The 2 ways, "add `d` each time" and "work out `a + i × d`", give the same numbers. The first avoids multiplication, the second can jump straight to any term.

**Common mistakes.**

- Running `c − 1` or `c + 1` rounds.
- Using `int`, so big terms overflow.
- Adding `d` before printing, so the list starts at a + d instead of `a`.
- Printing each term on its own line instead of one line.
- Printing in C with `%d` for a `long long`.

> **Note:** Always test `c = 1` and the biggest values together, like `1000000000 1000000000 50000`. The first checks the loop count, the second checks the size of the numbers.

**Related problems.** `running-total-print` also prints a value in every round that is built from the one before. `count-divisors-fast` uses a `for` loop with a careful stopping point, just like counting terms here.

**Interview follow-up.** How would you print only the terms that are multiples of 5? Keep the same loop, and print `term` only `if (term % 5 == 0)`. Watch out: in C and Java a negative term gives a negative remainder, like −10 % 5 = 0 but −7 % 5 = −2, so testing `== 0` is safe, while testing `== 2` would not be.

**Start at `a`, print the term and then add `d`, exactly `c` times, with every number in a 64-bit box.**
