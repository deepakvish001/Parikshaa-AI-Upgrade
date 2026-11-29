## Problem

**Jasleen runs a ribbon workshop in Kapurthala. She has `t` orders (1 ≤ t ≤ 10^4). An order has `n` ribbons with lengths from 1 to 10^18 units, and the sum of `n` over all orders is at most 4 × 10^4. She cuts every ribbon of an order into pieces of one same length, with nothing left over, and she wants that length as big as possible. Print it for each order.**

```text
Input:  3
        3
        12 18 30
        2
        35 14
        1
        17
Output: 6
        7
        17
```

A piece length works when it divides every ribbon. The biggest such length is the **greatest common divisor**, the gcd, of all the lengths. You met gcd with the remainder loop. Now there are many numbers in a case, and many cases.

## Understand The Problem

**Input.** Line 1 has `t`. Each order then takes 2 lines: one with `n`, and one with the `n` lengths. The starter is empty, so you read everything yourself.

- What is the answer for 1 ribbon? Its own length. The gcd of one number is that number.
- Can the answer be 1? **Yes.** For 35 and 14 it is 7, but for 4, 9 and 6 it is 1: pieces of 1 unit always work.
- How big are the numbers? Up to 10^18, so every length and the gcd need 64 bits.
- Why "the sum of `n` is at most 4 × 10^4"? One order may have 4 × 10^4 ribbons, or there may be 10^4 small orders. Either way the whole input has at most 4 × 10^4 lengths.

**Output.** `t` lines, the gcd of each order.

> **Note:** The gcd of many numbers can be built one number at a time: gcd(a, b, c) = gcd(gcd(a, b), c). So keep a running `g`, and fold each new length into it with Euclid's loop.

## Coming Up With The Solution

For each case: read `n`. Read the first length into `g`. For each of the other `n - 1` lengths `x`, replace `g` by gcd(`g`, `x`) with the remainder loop: while `b > 0`, set `a, b = b, a % b`. Print `g`.

**Example 1:** orders `12 18 30`, `35 14`, `17` → `6 7 17`

Why this example? It is the first sample. In order 1, `g` goes 12, then gcd(12, 18) = 6, then gcd(6, 30) = 6. Order 2 gives 7. Order 3 has 1 ribbon, so the answer is 17 with no Euclid at all.

**Example 2:** orders `1000000000000000000 999999999999999998 500000000000000000` and `999999999999999989 3` → `2 1`

Why this example? It is the second sample. The first 2 lengths differ by 2, and both are even, so their gcd is 2. The numbers do not fit in an `int`, so this sample breaks a 32-bit program at once.

**Example 3:** orders `4 8` and `3 9` → `4 3`

Why this example? If `g` is made once, before all cases, order 2 starts from 4. Then gcd(4, 3) = 1 and gcd(1, 9) = 1, and it prints `1` instead of `3`.

**Example 4:** orders `4 9 1` and `5` → `1 5`

Why this example? After 4 and 9, `g` is already 1. It is tempting to `break` there. But then the length 1 is never read. The next order reads that 1 as its `n`, and everything after it shifts.

| Order | Lengths | g after each length | Answer |
|---|---|---|---|
| 1 | 12 18 30 | 12, 6, 6 | 6 |
| 2 | 35 14 | 35, 7 | 7 |
| 3 | 17 | 17 | 17 |

**Observations.**

- `g` can only go down or stay the same, since gcd(`g`, `x`) divides `g`.
- Once `g` is 1, it stays 1. The answer is known, but the input is not finished.
- Each Euclid run takes very few rounds, about 90 at most for 64-bit numbers.

### Brute force

Try every possible piece length `d`, from the smallest length down to 1, and stop at the first `d` that divides all lengths of the order.

```text
READ t
REPEAT t TIMES:
    READ n and the n lengths
    m ← the smallest length
    FOR d FROM m DOWN TO 1:
        IF d divides every length THEN
            PRINT d
            STOP this loop
```

It is correct, but hopeless for big numbers: with lengths near 10^18 it may try about 10^18 values of `d`. Our brute checker uses a ready-made gcd tool instead, only to check answers.

### Optimal

```text
READ t
REPEAT t TIMES:
    READ n
    READ g            (the first length)
    REPEAT n - 1 TIMES:
        READ x
        a ← g, b ← x
        WHILE b > 0:
            r ← a mod b
            a ← b
            b ← r
        g ← a
    PRINT g
```

**A wrong turn: stopping early.** "If `g` is 1, `break`" looks clever. The printed answer is even right for that order. But the rest of its lengths stay in the input, and the next order reads them as its `n` and its lengths. Read the whole case, always.

> **Note:** Make `g` inside the loop over the cases, from the case's own first length. A `g` that lives outside keeps the gcd of every order so far, and it can never go back up.

## Writing The Solution

Check these before you submit:

- Do you read `n`, then exactly `n` lengths, for every case?
- Is `g` made inside the loop over the cases?
- Are `g`, `x`, `a` and `b` 64-bit?
- Does Euclid's loop run while `b > 0` and end with the answer in `a`?
- Is there no `break` that skips the rest of a case?
- Does JavaScript use `BigInt`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:gcd-cases-dry-run]]

| Step | a | b |
|---|---|---|
| gcd(12, 18) | 12 | 18 |
| | 18 | 12 |
| | 12 | 6 |
| | 6 | 0 |

So gcd(12, 18) = 6. Then gcd(6, 30) is quick: 30 mod 6 = 0, so `g` stays 6.

**What is the time complexity?** Each Euclid run takes O(log V) rounds, where V is at most 10^18. Each length is folded once, so the total is O(S × log V), where S ≤ 4 × 10^4 is the sum of `n`. That is only a few million steps.

**What is the space complexity?** O(1): we read each length and use it at once, without keeping a list.

**Interesting observations.**

- The order of the lengths does not change the gcd.
- You may also start with `g = 0` and fold all `n` lengths, because gcd(0, x) = x. Starting from the first length is just as good.

**Common mistakes.**

- Making `g` once, before all cases.
- Reading lengths into an `int`.
- `break` when `g` becomes 1, leaving lengths unread.
- Printing `b` instead of `a` after Euclid's loop, which is always 0.

> **Note:** Test with an order whose gcd is 1 before its last length, followed by another order. It catches the early `break` at once.

**Related problems.** `gcd-by-remainder` finds the gcd of 2 numbers with the same loop. `t-cases-reverse-each` is another multi-case problem with 64-bit numbers. `t-cases-is-prime` also needs a fresh flag in every case.

**Interview follow-up.** How would you find the least common multiple of an order instead? Use lcm(a, b) = a / gcd(a, b) × b, folded one length at a time. Divide first, so the middle step stays small, and watch for overflow, because the lcm can grow far past 10^18.

**For each case, start `g` from its own first length, fold every other length in with Euclid's loop, read the whole case, and keep everything in 64 bits.**
