## Problem

**2 solar farms sent `a` and `b` units to the grid, each up to 2·10^9. Print their average `(a + b) / 2`, rounded down. The sum can reach 4·10^9, so the adding must happen in a 64-bit box.**

```text
Input:  2000000000 1999999999
Output: 1999999999
```

The answer is never bigger than the largest reading. That is the trap. The answer fits in `int`, but the step in the middle does not.

## Understand The Problem

Read the bounds first. They decide the type of every box.

**Input.** One line with 2 whole numbers, `a` and `b`. The starter has already read them into `long long` (C, C++) or `long` (Java).

- How big can each reading be? Up to 2·10^9 = 2000000000. The largest `int` is 2147483647. So each reading fits in `int` on its own.
- Can a reading be 0? **Yes.** A farm may send nothing in a bad year. So `0 0` is a real input, and its answer is 0.
- How big can `a + b` be? Up to 4·10^9. That is almost twice the `int` limit.
- How big can the answer be? At most 2·10^9, because an average is never more than the larger value.

**Output.** One line with one whole number. No label. No decimal point.

**Process.** Add, then halve, then drop the half if the sum is odd.

> **Note:** "Rounded down" is free in C, C++ and Java. When both sides of `/` are whole numbers, the computer drops the part after the point. So `17 / 2` is 8. In Python use `//`. In JavaScript use `Math.floor`.

Why does the size of the middle step matter? A value lives in a box. The box for `a + b` must hold 4·10^9, even if the final answer is small again. The computer does not look ahead. It adds first, in whatever type the 2 sides have. If that type is `int`, the sum wraps to a negative number before the division even starts.

## Coming Up With The Solution

Let us try a few inputs by hand and watch 2 things: the size of the sum, and whether the sum is odd.

**Example 1:** `7 10` → `8`

Why this example? It is the first sample. 17 is odd, so the true average 8.5 becomes 8. It shows the rounding rule.

**Example 2:** `2000000000 1999999999` → `1999999999`

Why this example? It is the second sample. The sum 3999999999 is bigger than 2147483647. In `int` it wraps to −294967297, and half of that is −147483648. A negative average of 2 positive readings!

**Example 3:** `3 5` → `4`

Why this example? Both readings are odd. It catches the "halve first" idea, which gives 1 + 2 = 3.

**Example 4:** `1073741824 1073741824` → `1073741824`

Why this example? The sum is 2147483648, just 1 past the `int` limit. It is the smallest sum that breaks an `int` program.

**Observations.**

- The answer fits in `int`, but the sum does not. Check the middle steps, not only the input and the output.
- `long long` / `long` holds about 9·10^18, so 4·10^9 is tiny for it.
- In Python a whole number can grow as big as needed. In JavaScript a `Number` is exact up to 2^53 − 1, about 9·10^15, so 4·10^9 is safe there too.

### Brute force

Here "brute" means a more careful, more literal way. Halve each reading on its own, so no number ever gets bigger than the input:

```text
half_a ← a / 2,  left_a ← a % 2
half_b ← b / 2,  left_b ← b % 2
PRINT half_a + half_b + (left_a + left_b) / 2
```

The last part puts back the lost halves. If both readings are odd, `left_a + left_b` is 2, and 2 / 2 adds 1. If only one is odd, it is 1, and 1 / 2 adds 0. This is correct and never overflows. But it has 3 extra steps, and each one is a place for a slip. It is a good checker, not the first thing to write.

### Optimal

Keep the sum in a 64-bit box:

```text
READ a, b            (already in long long / long)
s ← a + b            (s is long long / long too)
avg ← s / 2          (whole-number division drops the half)
PRINT avg
```

**A wrong turn.** "Each reading fits in `int`, so I will read into `int`." In Java that is `int a = in.nextInt();` and then `(a + b) / 2`. On `2000000000 2000000000` the sum wraps to −294967296, and the program prints −147483648. Wrong Answer.

**Another wrong turn.** "I will avoid the big sum and write `a / 2 + b / 2`." It never overflows. But on `3 5` it gives 1 + 2 = 3, while the right answer is 4. Each odd reading drops 1/2, and 2 dropped halves make a whole unit. The samples do not catch this: in `7 10` only one reading is odd. The hidden tests do.

> **Note:** A fix for overflow must still give the same answer. Before you trust a "safe" formula, test it on small odd numbers, where the rounding shows.

## Writing The Solution

The code is 2 lines of work. Check these before you submit:

- Is the sum `s` a `long long` (C, C++) or `long` (Java), not an `int`?
- In C, do I print with `%lld`?
- Do I use whole-number division, so 17 / 2 gives 8 and not 8.5?
- In Python, did I write `//` and not `/`? In JavaScript, did I use `Math.floor`?
- Did I print only the number, with no label?
- Did I test `3 5` and `2000000000 2000000000`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `7 10`.

[[visual:farm-average-dry-run]]

| Step | a | b | s | avg | printed |
|---|---|---|---|---|---|
| read | 7 | 10 | – | – | – |
| add | 7 | 10 | 17 | – | – |
| halve | 7 | 10 | 17 | 8 | – |
| print | 7 | 10 | 17 | 8 | `8` |

Now do it on paper with `2000000000 1999999999`. In a 64-bit box the add row shows 3999999999 and the halve row 1999999999. In an `int` box the add row would show −294967297. That one row is the whole bug.

**What is the time complexity?** O(1). One addition, one division and one print.

**What is the space complexity?** O(1): 4 boxes, `a`, `b`, `s` and `avg`.

**Interesting observations.**

- The wrapped sum is not random. 3999999999 − 2^32 = −294967297. The `int` box keeps only the last 32 bits.
- For readings that are never negative, the trick `a + (b − a) / 2` also avoids a big sum, when `a ≤ b`. You will meet it again in binary search, where 2 positions are averaged.
- Python's `//` and C's `/` agree here because nothing is negative. With negative numbers they round in different directions.

**Common mistakes.**

- An `int` sum, or `int` inputs.
- `a / 2 + b / 2`, which is 1 too small when both readings are odd.
- `%d` instead of `%lld` in C.
- Using `double`: `(a + b) / 2.0` prints `8.5` or `8.0`, which is not a whole number.
- Python `/`, which also gives `8.5`.

> **Note:** Ask 3 questions for every formula: how big can the input be, how big can each middle step be, and how big can the answer be. The biggest of the 3 picks the type.

**Related problems.** `int-edge-neighbours` works right at the edge of the `int` range, where 1 more is already too much. `product-mod-billion` meets a middle step that is much bigger: a product up to 10^18.

**Interview follow-up.** What if each reading could be up to 9·10^18, so that even `long long` cannot hold the sum? Then the brute way is the answer: halve each reading first and add back 1 when both are odd. Or, for `a ≤ b`, use `a + (b − a) / 2`. The interviewer wants to hear that you saw the middle step, not just the answer.

**The answer fits, but the middle step may not: always size the box for the biggest value the program makes along the way.**
