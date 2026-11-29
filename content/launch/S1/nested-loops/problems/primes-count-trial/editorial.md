## Problem

**The houses in Chinmay's lane are numbered 1 to `n` (1 ≤ n ≤ 30000). Every house with a prime number gets a solar lamp. Print how many lamps are needed: the count of primes from 1 to `n`. An outer loop goes over the numbers, and an inner loop tests each one.**

```text
Input:  10
Output: 4
```

You already know how to test 1 number for being prime: a flag, a loop over divisors, and a `break`. Now that whole test becomes the body of another loop. This is the most common shape of a nested loop: "for every item, do a small search".

## Understand The Problem

**Input.** 1 whole number `n`, already read for you.

- Is 1 prime? **No.** A prime has exactly 2 divisors, and 1 has only 1. So the outer loop starts at 2, and for `n = 1` the answer is 0.
- Is 2 prime? **Yes.** It is the only even prime. Its inner loop does not even run, because 2 × 2 = 4 is more than 2.
- How big is the answer? For `n = 30000` there are 3245 primes. That fits in an `int` easily.
- Which divisors must we try? Only `d` with `d × d ≤ x`. If `x = a × b` with both bigger than 1, the smaller of `a` and `b` is at most √x, so it shows up in that range.

**Output.** 1 line with the count.

> **Note:** The range `d × d ≤ x` keeps the inner loop short. For `x = 29989` it tries at most 172 values of `d`, not 29987.

## Coming Up With The Solution

Write the prime test for 1 number first, and check it alone. Then wrap it in a loop over `x`. Each round of the outer loop asks "is this `x` prime?", and the inner loop answers.

**Example 1:** `10` → `4`

Why this example? It is the first sample. It has every kind of round: primes like 2 and 3, where the inner loop finds nothing; even numbers like 4, where it breaks at once at `d = 2`; and 9, where it breaks only at `d = 3`, the square root.

**Example 2:** `1` → `0`

Why this example? It is the second sample. The outer loop from 2 to 1 runs 0 times. If you start the outer loop at 1, the inner loop for `x = 1` also runs 0 times, the flag stays true, and 1 is counted by mistake.

**Example 3:** `25` → `9`

Why this example? It ends on 25 = 5 × 5. The only small divisor of 25 is 5, and 5 × 5 = 25. With `d × d < x` the loop stops at `d = 4`, misses 5, and calls 25 prime.

**Example 4:** `30000` → `3245`

Why this example? It is the biggest input. It checks that the program is fast enough, and it catches a flag that is set only once: such a program prints 2 here.

| n | Primes up to n | Count |
|---|---|---|
| 10 | 2, 3, 5, 7 | 4 |
| 1 | none | 0 |
| 25 | 2, 3, 5, 7, 11, 13, 17, 19, 23 | 9 |

**Observations.**

- The flag describes the current `x` only. So it must be set to true again for every new `x`.
- The `break` leaves the inner loop only. That is exactly what we want here: the outer loop must go on to the next number.
- Most numbers that are not prime break very early, often at `d = 2` or `d = 3`. Only primes run the inner loop to the end.

### Brute force

Count every divisor of `x` by trying all `d` from 1 to `x`. Then `x` is prime when the divisor count is exactly 2.

```text
READ n
count ← 0
FOR x FROM 1 TO n:
    divisors ← 0
    FOR d FROM 1 TO x:
        IF x MOD d = 0 THEN divisors ← divisors + 1
    IF divisors = 2 THEN count ← count + 1
PRINT count
```

This one is simple, and it even gets 1 right by itself, because 1 has only 1 divisor. But the inner loop runs `x` times, so in total it runs about `n × n / 2` times. For `n = 30000` that is about 4.5 × 10^8 steps: far too slow.

### Optimal

Stop as early as you can, in 2 ways: try only `d × d ≤ x`, and `break` at the first divisor.

```text
READ n
count ← 0
FOR x FROM 2 TO n:
    isPrime ← true                       (reset for every x)
    FOR d FROM 2 WHILE d × d ≤ x:
        IF x MOD d = 0 THEN isPrime ← false, BREAK    (leaves the d loop)
    IF isPrime THEN count ← count + 1
PRINT count
```

**A wrong turn: setting the flag once.** It is tempting to write `isPrime = true` once at the top, next to `count = 0`. It works for 2 and 3. Then 4 sets it to false, and nothing ever sets it back. Every later number looks not prime, and for `10` the program prints 2. A flag that belongs to one item must be reset inside the loop over items.

> **Note:** Here the reset sits inside the outer loop but outside the inner loop. Ask "whose flag is this?" The answer is "the current `x`'s", so it goes where a new `x` begins.

## Writing The Solution

Check these before you submit:

- Does the outer loop start at 2 and end at `n`, with `<=`?
- Is `isPrime = true` inside the outer loop, before the inner loop?
- Does the inner loop use `d * d <= x`, with `<=`?
- Does the `break` sit inside the `if`, right after setting the flag to false?
- Is the count updated after the inner loop, not inside it?
- Do `10`, `1` and `25` print 4, 0 and 9?

In C there is no `bool` without a header, so the code uses an `int` flag with 1 for true and 0 for false.

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `10`.

[[visual:primes-count-dry-run]]

| x | d tried | Divisor found? | count |
|---|---|---|---|
| 2 | none | no | 1 |
| 3 | none | no | 2 |
| 4 | 2 | yes, 2 | 2 |
| 5 | 2 | no | 3 |
| 6 | 2 | yes, 2 | 3 |
| 7 | 2 | no | 4 |
| 8 | 2 | yes, 2 | 4 |
| 9 | 2, 3 | yes, 3 | 4 |
| 10 | 2 | yes, 2 | 4 |

The program prints `4`.

**What is the time complexity?** The outer loop runs about `n` times. The inner loop runs at most about √x times, so the total is at most about `n √n`, which is O(n √n). For `n = 30000` that bound is about 3.5 × 10^6, and the real count is smaller, because most numbers break early.

**What is the space complexity?** O(1): just `n`, `x`, `d`, the flag and the count.

**Interesting observations.**

- Primes get rarer as numbers grow: 4 of the first 10 numbers are prime, but only 3245 of the first 30000.
- Apart from 2 and 3, every prime is 1 more or 1 less than a multiple of 6, like 5, 7, 11 and 13.

**Common mistakes.**

- The flag set once, before the outer loop.
- The outer loop starting at 1, so 1 is counted.
- `d * d < x`, so squares of primes like 4, 9, 25 and 49 are counted.
- Adding to the count inside the inner loop, once per `d`, instead of once per `x`.

> **Note:** Test the ends of every loop. Here that means `n = 1` (no rounds), `n = 2` (the first prime) and an `n` that is a square, like 25 or 121.

**Related problems.** `prime-check-flag` is the inner test on its own. `next-prime-after` runs the same test inside a search that stops at the first prime. `perfect-numbers-list` uses the same outer-and-inner shape to add up divisors.

**Interview follow-up.** How would you print the primes themselves, on one line? Print `x` where you now add 1 to the count. For a much bigger `n`, like 10^7, you would switch to a sieve, which marks the multiples of each prime in a list. Lists come in the arrays chapter.

**Reset the flag for every `x`, start at 2, test `d` while `d * d <= x`, and let the `break` leave only the inner loop.**
