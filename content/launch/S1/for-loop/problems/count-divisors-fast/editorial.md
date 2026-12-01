## Problem

**Tanvir has `n` bulbs (1 ≤ n ≤ 10^12). He can light them as a rectangle of `r` rows only when `r` divides `n` exactly. Print how many divisors `n` has, using a loop that stops once `i × i` is bigger than `n`.**

```text
Input:  36
Output: 9
```

This is the first loop in this chapter where the obvious loop is too slow. Looping from 1 to `n` is correct, but for `n = 10^12` it needs a million million rounds. The trick here is to stop much earlier and still count every divisor.

## Understand The Problem

**Input.** One whole number `n`. The starter has already read it into a 64-bit box (`long long` in C and C++, `long` in Java).

- Can `n` be 1? **Yes.** Then there is only 1 divisor, the number 1 itself.
- Can `n` be prime, like 97? **Yes.** Then the answer is 2: the numbers 1 and 97.
- Can `n` be a perfect square, like 36? **Yes.** This is the case that needs care, as we will see.
- Can `n` be huge? It goes up to 10^12. That does not fit in a 32-bit `int`, whose largest value is about 2.1 × 10^9.

**Output.** One number: how many whole numbers from 1 to `n` divide `n` with remainder 0.

> **Note:** 1 and `n` always count. 1 row of `n` bulbs and `n` rows of 1 bulb are both rectangles for Tanvir.

## Coming Up With The Solution

The key fact: divisors come in pairs. If `i` divides `n`, then `n / i` divides `n` too, because `i × (n / i) = n`. For 36 the pairs are (1, 36), (2, 18), (3, 12), (4, 9) and (6, 6). In every pair, the smaller number is at most the square root of `n`. So we only need to try `i` while `i × i ≤ n`, and each hit gives us 2 divisors at once.

**Example 1:** `36` → `9`

Why this example? It is the first sample, and 36 is a perfect square. We try `i` from 1 to 6. The hits are 1, 2, 3, 4 and 6. The first 4 hits give 2 divisors each, so 8. The hit at `i = 6` gives (6, 6), and 6 is only 1 divisor. Total 9. If you add 2 for every hit, you get 10, which is wrong.

**Example 2:** `1000000` → `49`

Why this example? It is the second sample. The loop runs only up to `i = 1000`, not up to a million. There are 25 hits: 24 of them give 2 divisors and `i = 1000` gives 1 (since 1000 × 1000 = 1000000). So 48 + 1 = 49. A loop to `n` would do 1,000,000 rounds here, and the fast loop does 1,000.

**Example 3:** `97` → `2`

Why this example? 97 is prime. We try `i` from 1 to 9 (since 10 × 10 = 100 > 97). Only `i = 1` divides, and it gives the pair (1, 97). The answer is 2, and the loop took just 9 rounds.

**Example 4:** `1` → `1`

Why this example? The smallest input. At `i = 1`, `1 × 1 ≤ 1`, and 1 divides 1. Also `1 == 1 / 1`, so this is the square-root case. We add 1, not 2. The answer is 1.

| n | Rounds of the fast loop | Hits | Square root? | Divisors |
|---|---|---|---|---|
| 1 | 1 | 1 | yes | 1 |
| 36 | 6 | 5 | yes | 9 |
| 97 | 9 | 1 | no | 2 |
| 1000000 | 1000 | 25 | yes | 49 |

**Observations.**

- Every divisor `d` larger than the square root has a partner `n / d` smaller than the square root. So no divisor is missed.
- A pair has 2 different numbers, except when `i × i = n`. Then the pair is (i, i), and it is 1 divisor.
- The fast loop does about `√n` rounds. For 10^12 that is 10^6 rounds, which is quick.

### Brute force

Try every number from 1 to `n` and count the ones that divide `n`.

```text
READ n
count ← 0
FOR d FROM 1 TO n:
    IF n MOD d = 0 THEN count ← count + 1
PRINT count
```

It is the plain meaning of "divisor", so it is a good check for small `n`. But it does `n` rounds. For `n = 10^12` that is about 10^12 rounds, and even a fast computer needs many minutes. The judge stops it after 1 second.

### Optimal

```text
READ n
count ← 0
FOR i FROM 1 WHILE i × i ≤ n:
    IF n MOD i = 0 THEN
        IF i = n / i THEN count ← count + 1
        ELSE count ← count + 2
PRINT count
```

The condition of the `for` loop is `i * i <= n`, not `i <= n`. That one change makes the loop a million times shorter for the biggest input.

**A wrong turn: always adding 2.** It is tempting to write `count += 2` for every hit, because "divisors come in pairs". For 36 this gives 10, since the pair (6, 6) is counted as 2 numbers. Every perfect square breaks this code, and 1 is a perfect square too.

**Another wrong turn: an `int` loop variable.** If `i` is an `int`, then `i * i` is also worked out as an `int`. At `i = 46341` the product is 2,147,488,281, which is past the `int` limit. It wraps around to a negative number, and a negative number is always `≤ n`. So the loop never stops for a big `n`. Make `i` a `long long` (or `long` in Java).

> **Note:** In Python a `for i in range(...)` needs its end before it starts. The end here is "while `i * i <= n`", so the Python code writes the same loop with `while` and adds 1 to `i` at the end of each round.

## Writing The Solution

Check these before you submit:

- Is `n` read into a 64-bit box?
- Is the loop variable `i` 64-bit too, so `i * i` cannot overflow?
- Does the loop start at 1, not 0? (`n % 0` crashes.)
- Is the condition `i * i <= n`, with `<=` so the square root is tried?
- Do you add 1 when `i == n / i`, and 2 otherwise?
- Does `36` print 9, and `1` print 1?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `36`.

[[visual:divisors-dry-run]]

| i | i × i | 36 % i | Pair | count |
|---|---|---|---|---|
| 1 | 1 | 0 | (1, 36) | 2 |
| 2 | 4 | 0 | (2, 18) | 4 |
| 3 | 9 | 0 | (3, 12) | 6 |
| 4 | 16 | 0 | (4, 9) | 8 |
| 5 | 25 | 1 | – | 8 |
| 6 | 36 | 0 | (6, 6) | 9 |

At `i = 7`, `7 × 7 = 49 > 36`, so the loop ends and 9 is printed.

**What is the time complexity?** O(√n): the loop runs about `√n` times, so at most 10^6 rounds for 10^12. The brute force is O(n).

**What is the space complexity?** O(1): just `n`, `i` and `count`.

**Interesting observations.**

- A number has an odd count of divisors only when it is a perfect square. The (i, i) pair is the only pair with 1 member.
- The largest count for `n ≤ 10^12` is 6720, for 963761198400. So `count` itself fits easily in an `int`. Only `n` and `i` need 64 bits.

**Common mistakes.**

- Adding 2 for the square root, so 36 gives 10.
- Looping up to `n`, which is right but far too slow.
- Using an `int` for `i`, so `i * i` overflows and the loop never ends.
- Starting the loop at 0, which divides by 0.
- Writing `i * i < n`, which skips the square root, so 36 gives 8.

> **Note:** Test a perfect square every time you write this loop: 1, 36 and 10^12 are all squares. Most bugs here hide in the (i, i) pair.

**Related problems.** `perfect-number-check` uses the same pairs, but adds the divisors instead of counting them. `arithmetic-steps-list` is another `for` loop where the start, the step and the stop must be chosen with care.

**Interview follow-up.** How would you print all the divisors in increasing order? Print each small `i` as the loop finds it. The big partners `n / i` come out in decreasing order, so save them and print them backwards after the loop. You will need an array for that, which comes in a later chapter.

**Divisors come in pairs (i, n / i), so loop only while `i * i <= n` with a 64-bit `i`, add 2 for each pair and 1 when `i == n / i`.**
