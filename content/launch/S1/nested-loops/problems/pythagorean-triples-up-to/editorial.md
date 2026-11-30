## Problem

**Shakeel's longest stick is `n` units (1 ≤ n ≤ 1000). Count the triples of whole lengths `a < b < c ≤ n` with `a × a + b × b = c × c`, like 3, 4, 5. Loop over `a` and `b`, and decide `c` without a third loop.**

```text
Input:  13
Output: 3
```

This problem puts 3 ideas from the chapter together: the triangle loop `b = a + 1`, a `break` that leaves only the inner loop, and counting the work to keep it at O(n²) instead of O(n³).

## Understand The Problem

**Input.** 1 whole number `n`, already read for you.

- Is `(4, 3, 5)` a new triple? **No.** It is the same 3 sticks. We keep `a < b` so each triple is counted once.
- Are `(3, 4, 5)` and `(6, 8, 10)` the same? **No.** They are different lengths, so they are 2 triples.
- Can `a = b`? **No.** Then `c × c = 2 × a × a`, and that is never a perfect square. So `a < b` loses nothing.
- Must `c` be at most `n`? **Yes.** `9, 12, 15` is a real triple, but for `n = 13` the stick of 15 is too long.
- How big do the numbers get? `a × a + b × b ≤ 2 × 10^6`, so `int` is fine.

**Output.** One number: the count.

> **Note:** `c ≤ n` is the same as `c × c ≤ n × n`, because both sides are positive. So we can test `s = a × a + b × b` against `n × n` before we even find `c`.

## Coming Up With The Solution

Once `a` and `b` are fixed, `c` is not a choice: it must be the square root of `a × a + b × b`. So we need only 2 loops, plus a test "is this a perfect square?".

**Example 1:** `5` → `1`

Why this example? It is the first sample. Only `3, 4` gives a square, 25. Pairs like `3, 5` give 34, which is past 25, so the inner loop can stop there.

**Example 2:** `13` → `3`

Why this example? It is the second sample. It has `(3, 4, 5)`, its double `(6, 8, 10)`, and a new shape, `(5, 12, 13)`. The pair `9, 12` gives 225 = 15 × 15, but 15 > 13, so a program without the `c ≤ n` check prints 4.

**Example 3:** `4` → `0`

Why this example? The smallest triple needs a stick of 5. For any `n` below 5, the answer is 0, and we must still print it.

**Example 4:** `25` → `8`

Why this example? 25 is the long side of 2 triples, `(7, 24, 25)` and `(15, 20, 25)`. Its pair `7, 24` has `b = 24`, close to `n`, so it checks that the inner loop goes far enough, with `<=`.

| n | Triples | Count |
|---|---|---|
| 5 | 3 4 5 | 1 |
| 13 | 3 4 5, 6 8 10, 5 12 13 | 3 |
| 4 | none | 0 |
| 25 | 3 4 5, 6 8 10, 5 12 13, 9 12 15, 8 15 17, 12 16 20, 7 24 25, 15 20 25 | 8 |

**Observations.**

- For a fixed `a`, `s` grows as `b` grows. Once `s > n × n`, every later `b` is also too big.
- Every multiple of a triple is a triple: `(3k, 4k, 5k)` for any `k`.
- The answer grows a little faster than `n`: 52 for 100, 881 for 1000.

### Brute force

Try all 3 lengths with 3 loops and check the equation directly.

```text
READ n
count ← 0
FOR a FROM 1 TO n:
    FOR b FROM a + 1 TO n:
        FOR c FROM b + 1 TO n:
            IF a × a + b × b = c × c THEN count ← count + 1
PRINT count
```

It has no square roots and is easy to trust. But count the work: the 3 loops visit about `n × n × n / 6` triples, close to 1.7 × 10^8 for `n = 1000`. In C++ that might pass; in Python it is far too slow.

### Optimal

```text
READ n
count ← 0
FOR a FROM 1 TO n:
    FOR b FROM a + 1 TO n:
        s ← a × a + b × b
        IF s > n × n THEN BREAK            (leaves only the b loop; next a)
        c ← whole part of sqrt(s)
        WHILE c × c > s: c ← c - 1         (fix a value 1 too big)
        WHILE (c + 1) × (c + 1) ≤ s: c ← c + 1   (fix a value 1 too small)
        IF c × c = s THEN count ← count + 1
PRINT count
```

The `break` is safe because `s` only grows with `b`. It also does the `c ≤ n` check for us. After the `break`, the outer loop goes on with the next `a`: a `break` leaves only the loop it is in.

**A wrong turn: `b` from 1.** If `b` runs from 1, every triple shows up as `(3, 4, 5)` and again as `(4, 3, 5)`. The count doubles. Starting `b` at `a + 1` keeps one order.

**Another wrong turn: comparing with `n`.** `c ≤ n` turns into `s ≤ n × n`, not `s ≤ n`. Writing `s > n` stops the inner loop almost at once and the count comes out 0 or far too small.

> **Note:** `sqrt` works with decimals, and a decimal can come out a hair below the true root, like 4.9999999 for 5. Turning it into an `int` would then give 4. The 2 small `while` loops move `c` to the exact whole root, so the test `c × c == s` is safe.

## Writing The Solution

Check these before you submit:

- Does `b` start at `a + 1`?
- Is the break test `s > n * n`, with `n * n`?
- Is `c` fixed up after `sqrt`, before the test `c * c == s`?
- Is `count` set to 0 once and printed once?
- Do `5` and `13` print 1 and 3?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `5`, where `n × n = 25`.

[[visual:triples-dry-run]]

| a | b tried | s values | What happens |
|---|---|---|---|
| 1 | 2, 3, 4, 5 | 5, 10, 17, 26 | no square; 26 > 25, break |
| 2 | 3, 4, 5 | 13, 20, 29 | no square; 29 > 25, break |
| 3 | 4, 5 | 25, 34 | 25 = 5 × 5, count = 1; 34 > 25, break |
| 4 | 5 | 41 | 41 > 25, break |
| 5 | nothing | none | the inner loop does not run |

The program prints 1.

**What is the time complexity?** The 2 loops visit at most `n × (n − 1) / 2` pairs, and the `break` cuts that to fewer than 5 × 10^5 for `n = 1000`. Each pair costs a few steps, so the total is O(n²). The 3-loop brute force is O(n³).

**What is the space complexity?** O(1).

**Interesting observations.**

- A triple whose 3 numbers share no common factor, like `(3, 4, 5)` or `(5, 12, 13)`, is a "base" shape. All others are its multiples.
- In every triple, one of `a` and `b` is even.

**Common mistakes.**

- `b` from 1, which counts each triple 2 times.
- No `c ≤ n` check, which counts triples like `(9, 12, 15)` for `n = 13`.
- Comparing `s` with `n` instead of `n × n`.
- Using `sqrt` without the fix-up, which can miss a square by 1.

> **Note:** For counting problems with 3 unknowns, ask which one is decided by the other 2. Here `c` is decided by `a` and `b`, so a third loop is only searching for something you can compute.

**Related problems.** `list-all-pairs` is the same triangle loop on its own. `two-coin-ways` also replaces a search for the last number with a direct check.

**Interview follow-up.** How would you print the triples instead of counting them, sorted by `c`? Loop `c` from 5 to `n` outside. Inside, loop `a` from 1 while `2 × a × a < c × c`, and check whether `c × c − a × a` is a perfect square `b × b`. That is still 2 loops, O(n²) in all, and the triples come out sorted by `c`.

**Loop over `a` and `b = a + 1 .. n`, break the inner loop once `a × a + b × b > n × n`, and count the pair when the fixed-up whole square root `c` gives `c × c = s`.**
