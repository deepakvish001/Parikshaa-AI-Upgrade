## Problem

**There is one gear for each tooth count from 1 to `n` (1 ≤ n ≤ 2000). Count the pairs `i < j` whose tooth counts have gcd 1. Try every pair with 2 nested loops, and find each gcd with Euclid's loop inside them.**

```text
Input:  5
Output: 9
```

This problem puts 3 loops inside each other. The outer loop picks the first gear `i`. The middle loop picks the second gear `j`. The innermost loop is Euclid's loop, which finds `gcd(i, j)`. The main lesson is about the variables: the gcd loop changes its numbers, so it must work on copies.

## Understand The Problem

**Input.** One whole number `n`, already read for you.

2 numbers have gcd 1 when no number bigger than 1 divides both. Such numbers are called coprime.

- 4 and 9: the divisors of 4 are 1, 2, 4 and those of 9 are 1, 3, 9. Only 1 is common, so the gcd is 1.
- 4 and 6: 2 divides both, so the gcd is 2. This pair does not count.
- 1 and anything: the gcd is always 1, so gear 1 pairs evenly with every other gear.

Which pairs do we count? Pairs of 2 **different** gears, each pair once. So `(2, 3)` counts, `(3, 2)` is the same pair, and `(3, 3)` is not a pair.

**Output.** One number: the count. For `n = 1` there is no pair, so it is 0.

> **Note:** "Each pair once" is exactly the triangle from the lesson: `j` starts at `i + 1`. Starting at `j = 1` gives every pair 2 times and also adds `(i, i)` pairs.

## Coming Up With The Solution

First, the pair loops. For `n = 4`, `i = 1` gives `j = 2, 3, 4`; `i = 2` gives `j = 3, 4`; `i = 3` gives `j = 4`; and `i = 4` gives nothing. That is 6 pairs, which is `4 × 3 / 2`.

Next, the gcd. Euclid's loop from the lesson: while `b` is not 0, set `r = a % b`, then `a = b`, then `b = r`. When `b` becomes 0, `a` is the gcd. For `a = 4, b = 6`: first `r = 4`, so `a = 6, b = 4`. Then `r = 2`, so `a = 4, b = 2`. Then `r = 0`, so `a = 2, b = 0`. The gcd is 2.

**Example 1:** `5` → `9`

Why this example? It is the first sample. Of the 10 pairs, only `(2, 4)` shares a divisor. You can list them all by hand and check the count.

**Example 2:** `1` → `0`

Why this example? It is the second sample. The outer loop runs once, but the inner loop `j = 2 .. 1` does not run at all. The count stays 0.

**Example 3:** `4` → `5`

Why this example? It catches the copy mistake. If `a = i` is set once per row, then for `i = 2` the first pair `(2, 3)` leaves `a = 1`. The next pair `(2, 4)` is then tested as `gcd(1, 4)`, which is 1, and it is counted by mistake.

**Example 4:** `6` → `11`

Why this example? The gear 6 shares a divisor with 2, 3 and 4. 4 pairs fail in total: `(2, 4)`, `(2, 6)`, `(3, 6)` and `(4, 6)`. 15 pairs minus 4 is 11.

| n | All pairs | Pairs with gcd > 1 | Answer |
|---|---|---|---|
| 1 | 0 | none | 0 |
| 4 | 6 | (2, 4) | 5 |
| 5 | 10 | (2, 4) | 9 |
| 6 | 15 | (2, 4), (2, 6), (3, 6), (4, 6) | 11 |

**Observations.**

- Euclid's loop is short. Even for numbers near 2000 it ends in at most about 16 rounds, and usually in 3 or 4.
- If `a < b` at the start, the first round just swaps them, since `a % b` is `a`. So the order of `i` and `j` does not matter.
- About 61 out of every 100 pairs are coprime when `n` is large. For `n = 2000` the answer is 1216587.

### Brute force

Count from the bigger gear. For each `j`, the number of smaller gears `i` with gcd 1 is called `phi(j)`. It can be found from the prime factors of `j`: start with `j`, and for each different prime `p` that divides `j`, take away `phi / p`. Add up `phi(2) + phi(3) + ... + phi(n)`.

```text
READ n
total ← 0
FOR j FROM 2 TO n:
    phi ← j, m ← j
    FOR p FROM 2 WHILE p × p ≤ m:
        IF m MOD p = 0 THEN
            divide m by p until it no longer divides
            phi ← phi − phi / p
    IF m > 1 THEN phi ← phi − phi / m
    total ← total + phi
PRINT total
```

It is a good check, because it never computes a gcd and never looks at pairs. But it uses a formula (Euler's totient) that this chapter does not teach, so it is only here to test the main solution.

### Optimal

```text
READ n
count ← 0
FOR i FROM 1 TO n:
    FOR j FROM i + 1 TO n:
        a ← i
        b ← j
        WHILE b ≠ 0:
            r ← a MOD b
            a ← b
            b ← r
        IF a = 1 THEN count ← count + 1
PRINT count
```

The copies `a ← i` and `b ← j` sit inside the middle loop. So every pair starts fresh from its real numbers.

**A wrong turn: running Euclid on `i` and `j` themselves.** If the loop does `i = j` and `j = r`, it changes the loop counters. After the first pair, `i` may be 1 and `j` may be 0, and the loops lose their place. They can even run for ever.

**Another wrong turn: copying `a = i` before the middle loop.** It looks tidy, because `i` does not change in that row. But `a` does change: Euclid's loop leaves the gcd in it. The next `j` is then tested against that gcd, not against `i`. For `n = 4` the answer becomes 6.

> **Note:** A good habit: if a loop will change some numbers, copy them into fresh variables right before that loop, in the same block. Then nothing else is touched.

## Writing The Solution

Check these before you submit:

- Does `i` go from 1 to `n`, and `j` from `i + 1` to `n`?
- Are `a = i` and `b = j` set inside the inner loop, for every pair?
- Does Euclid's loop stop when `b` is 0, and is the gcd then in `a`?
- Do the loops never change `i` or `j`?
- Is `count` set to 0 once, before the outer loop?
- Do `5`, `1` and `4` print `9`, `0` and `5`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `5`.

[[visual:coprime-dry-run]]

| i | j values | gcd 1? | count after the row |
|---|---|---|---|
| 1 | 2, 3, 4, 5 | all 4 | 4 |
| 2 | 3, 4, 5 | 3 and 5 yes, 4 no | 6 |
| 3 | 4, 5 | both | 8 |
| 4 | 5 | yes | 9 |
| 5 | none | - | 9 |

The program prints `9`.

**What is the time complexity?** There are `n × (n − 1) / 2` pairs, and each gcd takes O(log n) rounds. So it is O(n² log n). For `n = 2000` that is about 2 × 10^6 pairs with a few rounds each, which is fast in C++ and Java and about 1 second in Python.

**What is the space complexity?** O(1): just `n`, `i`, `j`, `a`, `b`, `r` and `count`.

**Interesting observations.**

- When `j = i + 1`, the gcd is always 1: 2 numbers next to each other never share a divisor. So every row except the last one has at least 1 counted pair.
- If `j` is prime, every smaller `i` counts. For `n = 13`, the row of gear 13 adds 12.

**Common mistakes.**

- `j` starting at 1, so the answer is `2 × count + 1`.
- Copying `a = i` outside the inner loop, so a changed value is reused.
- Running Euclid on `i` and `j` directly, which breaks the loops.
- Counting when `a == 0` or `b == 1` instead of when the final `a` is 1.
- Starting `i` at 2, which forgets the `n − 1` pairs with gear 1.

> **Note:** For a pair count, always test a tiny `n` by hand. `n = 4` has only 6 pairs, so you can list them and compare with the program.

**Related problems.** `gcd-by-remainder` is Euclid's loop on its own. `t-cases-gcd-of-list` runs the same loop many times, as we do here, once per pair.

**Interview follow-up.** How would you make this fast for `n = 10^6`? Use the brute idea: the answer is the sum of `phi(j)` for `j` from 2 to `n`, and a sieve can find every `phi(j)` in about O(n log log n) time with a list of `n` numbers.

**Loop `j` from `i + 1` to count each pair once, and copy `a = i`, `b = j` inside the inner loop, because Euclid's loop changes the numbers it works on.**
