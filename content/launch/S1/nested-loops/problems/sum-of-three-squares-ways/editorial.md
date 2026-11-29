## Problem

**Devika has `n` tiles (0 ≤ n ≤ 10^4). Count the ways to write `n = a² + b² + c²` with whole numbers `0 ≤ a ≤ b ≤ c`. Fix `a` and `b` with 2 nested loops, and work out `c` from what is left.**

```text
Input:  27
Output: 2
```

The plain idea needs 3 loops, one for each side. The better idea is a trick that comes up again and again: when the last number is forced by the others, do not loop over it. Work it out. Here, once `a` and `b` are fixed, `c × c` must be exactly what is left.

## Understand The Problem

**Input.** One whole number `n`, already read for you.

A way is a set of 3 sides. We write it in order, `a ≤ b ≤ c`, so each set appears only once.

- For 27: `1² + 1² + 5² = 1 + 1 + 25` and `3² + 3² + 3² = 9 + 9 + 9`. That is 2 ways.
- Sides may be 0. For 25, `0, 0, 5` and `0, 3, 4` both work, since `9 + 16 = 25`.
- For 0, the only way is `0, 0, 0`, so the answer is 1.
- Some numbers have no way at all. 7 is the smallest: the squares below it are 0, 1 and 4, and no 3 of them make 7.

**Output.** One number: the count of ways.

> **Note:** "In order" is what makes the count honest. `1, 1, 5`, `1, 5, 1` and `5, 1, 1` are the same 3 mats. If the loops allow every order, 27 would give 4 instead of 2.

## Coming Up With The Solution

Every side is at most √n, because its square alone must fit. For `n = 10^4` that is 100. So the loops are short.

Fix `a` first, then `b`. The rest is `rest = n − a² − b²`. Now `c` is not free: `c × c` must equal `rest`. So `rest` must be a perfect square, and its root `c` must be at least `b` to keep the order.

To find the whole square root, start with `c = (int) sqrt(rest)`. A decimal square root can come out a tiny bit too small or too big, so fix it with 2 small loops: move `c` down while `c × c > rest`, and up while `(c + 1) × (c + 1) ≤ rest`. Then `c` is exactly the biggest whole number with `c × c ≤ rest`.

**Example 1:** `27` → `2`

Why this example? It is the first sample. It has one way with 2 equal sides (`1, 1, 5`) and one with 3 equal sides (`3, 3, 3`). Both test that `b` starts at `a` and `c ≥ b` allows equality.

**Example 2:** `7` → `0`

Why this example? It is the second sample. No `rest` is ever a perfect square that fits. The answer 0 must still be printed.

**Example 3:** `1` → `1`

Why this example? The only way is `0, 0, 1`. A program that counts orders also finds `0, 1, 0` and `1, 0, 0`, and prints 3.

**Example 4:** `50` → `3`

Why this example? It has 3 different ways: `0, 1, 7`, `0, 5, 5` and `3, 4, 5`. One has a 0 side, one has 2 equal sides, and one has all sides different.

| n | Ways (a, b, c) | Count |
|---|---|---|
| 27 | (1, 1, 5), (3, 3, 3) | 2 |
| 7 | none | 0 |
| 25 | (0, 0, 5), (0, 3, 4) | 2 |
| 50 | (0, 1, 7), (0, 5, 5), (3, 4, 5) | 3 |

**Observations.**

- For each pair `(a, b)` there is at most 1 `c`. That is why the third loop can go.
- The `b` loop stops when `a² + b² > n`, so `rest` is never negative.
- Numbers like 7, 15, 23 and 28 have no way at all. This is a famous fact about sums of 3 squares, and the program finds it on its own.

### Brute force

Loop over all 3 sides with `a ≤ b ≤ c`, each up to the biggest side `top` with `top × top ≤ n`, and count the triples whose squares add up to `n`.

```text
READ n
top ← biggest whole number with top × top ≤ n
ways ← 0
FOR a FROM 0 TO top:
    FOR b FROM a TO top:
        FOR c FROM b TO top:
            IF a × a + b × b + c × c = n THEN ways ← ways + 1
PRINT ways
```

It is a good check, because it uses no square root of `rest` and no perfect-square test. With `top ≤ 100` it does at most about 1.7 × 10^5 checks, which is fine. But it has one more loop than needed.

### Optimal

```text
READ n
ways ← 0
FOR a FROM 0 WHILE a × a ≤ n:
    FOR b FROM a WHILE a × a + b × b ≤ n:
        rest ← n − a × a − b × b
        c ← whole part of sqrt(rest)
        WHILE c × c > rest: c ← c − 1
        WHILE (c + 1) × (c + 1) ≤ rest: c ← c + 1
        IF c × c = rest AND c ≥ b THEN ways ← ways + 1
PRINT ways
```

The 2 small `while` loops only fix a rounding slip. They run 0 times almost always.

**A wrong turn: `b` from 0.** It feels safe to try every `b`. But then `a = 1, b = 5, c = 1` and `a = 5, b = 1, c = 1` are counted next to `1, 1, 5`. For 27 the answer becomes 4.

**Another wrong turn: forgetting `c ≥ b`.** Even with `b` from `a`, the computed `c` can be smaller than `b`. For 27, `a = 1, b = 5` leaves `rest = 1` and `c = 1`. Without the check, `1, 5, 1` is counted and the answer is 3.

> **Note:** You could also stop the `b` loop at `a² + 2b² ≤ n`. Then `rest ≥ b²` is sure, so `c ≥ b` holds on its own. The explicit check is easier to read, so the reference keeps it.

## Writing The Solution

Check these before you submit:

- Does `a` start at 0 and stop when `a * a > n`?
- Does `b` start at `a` and stop when `a * a + b * b > n`?
- Is `rest` worked out inside the inner loop, for each `b`?
- Is `c` fixed with the 2 small `while` loops after `sqrt`?
- Do you count only when `c * c == rest` and `c >= b`?
- Do `27`, `7` and `0` print `2`, `0` and `1`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `27`.

[[visual:three-squares-dry-run]]

| a | b | rest | c | Counted? |
|---|---|---|---|---|
| 0 | 0 to 5 | 27, 26, 23, 18, 11, 2 | 5, 5, 4, 4, 3, 1 | no, none is a square |
| 1 | 1 | 25 | 5 | yes |
| 1 | 5 | 1 | 1 | no, c < b |
| 3 | 3 | 9 | 3 | yes |
| 3 | 4 | 2 | 1 | no |

The other pairs leave a `rest` that is not a perfect square. The program prints `2`.

**What is the time complexity?** The pairs `(a, b)` with `a ≤ b` and `a² + b² ≤ n` are fewer than `n / 2`, and each costs a few steps. So it is O(n). For `n = 10^4` that is a few thousand steps.

**What is the space complexity?** O(1): just `n`, `a`, `b`, `rest`, `c` and `ways`.

**Interesting observations.**

- Up to 10^4, the number with the most ways is 9434, with 43 ways.
- Multiplying `n` by 4 never adds a way. If 3 squares add up to a multiple of 4, every side must be even, so halving all 3 sides gives a way for `n / 4`.

**Common mistakes.**

- `b` starting at 0, so orders are counted.
- No `c >= b` check, so `c` smaller than `b` slips in.
- Trusting `(int) sqrt(rest)` without testing `c * c == rest`, so every `rest` counts.
- Loop bounds like `a < n` instead of `a * a <= n`, which work but waste time.
- Forgetting that sides can be 0, by starting `a` at 1. Then 25 gives 1 way instead of 2.

> **Note:** When the last value in a search is fixed by the others, compute it and check it. That removes a whole loop. You will use this in many pair and triple problems.

**Related problems.** `perfect-square-side` checks if one number is a perfect square with `sqrt`. `coprime-pairs-count` also tries every pair with `j` starting from `i`, so each pair is seen once.

**Interview follow-up.** How would you count ordered triples instead, where `(1, 5, 1)` and `(1, 1, 5)` differ? Loop `a` and `b` from 0 each, and count every `rest` that is a perfect square. For 27 that gives 4.

**Fix `a ≤ b` with 2 loops, compute `c` from `rest = n − a² − b²` instead of looping over it, and count only when `c * c == rest` and `c >= b`.**
