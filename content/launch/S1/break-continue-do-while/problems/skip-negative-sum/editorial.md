## Problem

**Yashwant reads `n` toll entries (1 ≤ n ≤ 10^5, each from −10^9 to 10^9). A negative entry is a refund, and he skips it with `continue`. Print the sum of the other entries (in 64 bits) and how many of them there are. A 0 is a free pass: it adds nothing, but it is counted.**

```text
Input:  6
        450 -120 0 900 -30 450
Output: 1800 4
```

This problem is about `continue`, the partner of `break`. `break` ends the whole loop. `continue` ends only the current round and moves on to the next entry. Here we must look at every entry, so `break` is the wrong tool.

## Understand The Problem

**Input.** The starter has read `n`, the number of entries. Then come `n` whole numbers on one line. Reading them one by one is your job.

- Can an entry be 0? **Yes.** A free pass, for an ambulance or a school bus. It is not negative, so it is counted, and it adds 0 to the sum.
- Can every entry be negative? **Yes.** Then nothing is added, and the answer is `0 0`.
- Can a negative come first? **Yes.** The loop must still go on and look at the rest.
- Can the sum be big? Up to 10^5 entries of 10^9 each is 10^14. That does not fit in a 32-bit `int`, whose largest value is about 2.1 × 10^9.

**Output.** One line with 2 numbers: the sum of the entries that are not negative, then how many such entries there are.

> **Note:** "Not negative" means `x >= 0`. The test to skip is `x < 0`. Writing `x <= 0` throws away the free passes, and the count comes out too small.

## Coming Up With The Solution

We walk through the entries once. For each entry `x` there are two cases. If `x < 0`, it is a refund: we do nothing and go to the next entry. Otherwise we add `x` to `total` and add 1 to `count`.

`continue` lets us write the bad case first and leave the good case flat. The test `if x < 0: continue` is called a **guard**: it guards the rest of the body from the entries we do not want.

**Example 1:** `450 -120 0 900 -30 450` → `1800 4`

Why this example? It is the first sample, and it has all three kinds of entry. The 2 negative entries, -120 and -30, are skipped. The other 4 are added: 450 + 0 + 900 + 450 = 1800. The 0 adds nothing but is counted, so the count is 4, not 3.

**Example 2:** `-500 -200 -800` → `0 0`

Why this example? It is the second sample. Every entry is skipped, so the body after the guard never runs. `total` and `count` keep their first values, and we print `0 0`. The output is never empty.

**Example 3:** `-7 1 2 3 4` → `10 4`

Why this example? The refund comes first. With `continue`, the loop moves on and adds 1 + 2 + 3 + 4 = 10. With `break` in its place, the loop would stop at once and print `0 0`. This is the test that tells `break` and `continue` apart.

**Example 4:** `1000000000 1000000000 1000000000` → `3000000000 3`

Why this example? The sum is 3 × 10^9, which is past the `int` limit. An `int` total wraps around to a negative number. A `long long` total (or `long` in Java) holds it.

| Entries | Skipped | Added | Output |
|---|---|---|---|
| 450 -120 0 900 -30 450 | 2 | 4 | 1800 4 |
| -500 -200 -800 | 3 | 0 | 0 0 |
| -7 1 2 3 4 | 1 | 4 | 10 4 |
| 1000000000 1000000000 1000000000 | 0 | 3 | 3000000000 3 |

**Observations.**

- Every entry is read, even the skipped ones. The `continue` comes after the read, so the next round reads the next number.
- The count of skipped entries is `n - count`. We do not need a third variable for it.
- Only `total` needs 64 bits. `count` is at most 10^5, and each single entry fits in an `int`.

### Brute force

Put all the entries in a list, keep the ones that are not negative, and let the language add them up.

```text
READ n
READ the n entries into a list
kept ← the entries x with x ≥ 0
PRINT sum(kept), length(kept)
```

This is short in Python and easy to trust, so it is a good check. It uses a list, which we have not met yet in C++ or Java, and it keeps all `n` numbers in memory when we only need two.

### Optimal

```text
READ n
total ← 0
count ← 0
REPEAT n TIMES:
    READ x
    IF x < 0 THEN CONTINUE
    total ← total + x
    count ← count + 1
PRINT total, count
```

One pass, two variables. In a `for` loop, `continue` still runs the update `i++`, so the loop always moves forward.

**A wrong turn: `break` instead of `continue`.** They look alike in code, and both sit inside an `if`. But `break` ends the loop. On the first sample it stops at -120 and prints `450 1`. Every entry after the first refund is lost.

**Another wrong turn: `continue` in a `while` loop before the update.** If you write the loop as `while i < n` and put `i = i + 1` at the end of the body, a `continue` jumps over it. Then `i` never changes, the same negative entry is read again and again, and the loop never ends. Put the update before the `continue`, or use a `for` loop.

> **Note:** A `continue` in a `for` loop jumps to the update (`i++`) and then to the test. A `continue` in a `while` loop jumps straight to the test. This is the one place where the two loops act differently.

## Writing The Solution

Check these before you submit:

- Is `total` a `long long` (C, C++) or `long` (Java)?
- Is each entry read inside the loop, before the guard?
- Is the guard `x < 0`, so that a 0 is counted?
- Is it `continue`, not `break`?
- If you use a `while` loop, does the update come before the `continue`?
- Does the first sample print `1800 4`, and an all-negative input print `0 0`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:skip-negative-dry-run]]

| x | x < 0? | What happens | total | count |
|---|---|---|---|---|
| 450 | no | add | 450 | 1 |
| -120 | yes | `continue` | 450 | 1 |
| 0 | no | add | 450 | 2 |
| 900 | no | add | 1350 | 3 |
| -30 | yes | `continue` | 1350 | 3 |
| 450 | no | add | 1800 | 4 |

After 6 rounds the loop ends, and `1800 4` is printed.

**What is the time complexity?** O(n): each entry is read and looked at once. With 10^5 entries that is very fast.

**What is the space complexity?** O(1) for the optimal code: `n`, `x`, `total` and `count`. The brute force keeps a list, so it is O(n).

> **Note:** Python also has `continue`, and it works the same way. Python numbers never overflow, so the `int` trap shows up only in C, C++ and Java.

**Common mistakes.**

- `break` in place of `continue`, so the loop stops at the first refund.
- `x <= 0` as the guard, so free passes are not counted.
- An `int` total, which wraps around past about 2.1 × 10^9.
- A `while` loop whose update sits after the `continue`, which never ends.
- Reading the entry after the guard, so the guard tests an old value.

**Related problems.** `smallest-divisor-break` uses `break`: there one hit is enough, and the loop should stop. `menu-until-exit` reads values until a 0 with a `do-while` loop, and skips the invalid ones.

**Interview follow-up.** What if a refund also cancels the toll of the vehicle just before it? Then one pass with a guard is not enough on its own: you must remember the last added entry and take it back out. Try it by hand on `450 -120 900` before you write any code.

**Read every entry, skip a negative one with `continue` (never `break`), and add the rest to a 64-bit total while you count them, zeros included.**
