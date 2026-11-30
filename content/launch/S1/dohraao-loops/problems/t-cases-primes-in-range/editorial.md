## Problem

**Mr. Mohapatra asks `T` questions (1 ≤ T ≤ 10^4). Each question gives 2 numbers `a` and `b` (1 ≤ a ≤ b ≤ 10^6). For each question, print how many prime numbers there are from `a` to `b`, both included. The total length of all the ranges, the sum of (b − a + 1), is at most 10^5.**

```text
Input:  2
        1 10
        14 20
Output: 4
        2
```

This is the last problem of the loops revision, and it mixes three ideas: a `T`-case loop with a count that is reset per case, a loop over a range, and the prime test with a flag and `break`.

## Understand The Problem

**Input.** Line 1 has `T`. Then `T` lines follow, each with `a` and `b`. The starter is empty, so you read all of it yourself.

- What is a prime? A whole number with exactly 2 divisors, 1 and itself. 2, 3, 5, 7 and 11 are prime.
- Is 1 a prime? **No.** It has only 1 divisor. So the range `1 1` has 0 primes. This is the classic trap.
- Is 2 a prime? **Yes.** It is the only even prime.
- Are `a` and `b` included? **Yes.** In `1 10` the primes are 2, 3, 5 and 7: 4 of them.
- How much work is it? Every number in every range is tested once. The sum-of-lengths line says there are at most 10^5 numbers in all. Each test tries divisors up to √x, which is at most 1000.

**Output.** `T` lines; line `i` is the count for question `i`. A range with no primes prints `0`.

> **Note:** The values here fit easily in an `int`: `x` is at most 10^6, and `d * d` is at most about 10^6 too. Not every problem needs `long long`. Check the bounds, then choose.

## Coming Up With The Solution

Break the problem into three loops, one inside the other:

1. The **case loop** runs `T` times. Each round reads `a` and `b`, sets `count = 0`, and prints `count` at the end.
2. The **range loop** runs `x` from `a` to `b`.
3. The **divisor loop** tests one `x`: try `d = 2, 3, …` while `d * d <= x`. At the first `d` that divides `x`, `x` is not prime: set the flag to false and `break`.

Before the divisor loop, skip `x < 2` with `continue`, because 1 is not prime.

Why stop at √x? If `x = p × q` with both factors above √x, their product would be above `x`. So any composite `x` has a divisor no bigger than √x.

**Example 1:** `1 10` → `4`

Why this example? It is the first question of the first sample. The range starts at 1, so a program that forgets "1 is not prime" prints 5.

**Example 2:** `14 20` → `2`

Why this example? It is the second question of the first sample. The primes are 17 and 19. If `count` is not reset, this line prints 6 (4 from before + 2).

**Example 3:** `24 28` → `0`

Why this example? It is in the second sample. 25 = 5 × 5 is a square, and its only divisor other than 1 is 5 = √25. A loop with `d * d < x` never tries `d = 5`, so it calls 25 prime and prints 1.

**Example 4:** `999983 999983` → `1`

Why this example? 999983 is the biggest prime below 10^6. The divisor loop runs all the way to `d = 999`, about 1000 tries, with no `break`. That is the slowest single number.

| x | divisors tried | first divisor | prime? |
|---|---|---|---|
| 1 | none, skipped | — | no |
| 9 | 2, 3 | 3 | no |
| 17 | 2, 3, 4 | none | yes |
| 25 | 2, 3, 4, 5 | 5 | no |

**Observations.**

- `break` leaves only the divisor loop. The range loop goes on with the next `x`.
- Most numbers are not prime and stop early. Even numbers stop at `d = 2`. Only primes run the whole divisor loop.
- `count` belongs to one question, so it is declared inside the case loop.

### Brute force

For every `x`, count **all** its divisors, in pairs `d` and `x / d` up to √x, with no early stop. Call `x` prime when it has exactly 2 divisors.

```text
READ T
REPEAT T TIMES:
    READ a, b
    primes ← 0
    FOR x FROM a TO b:
        divisors ← 0
        FOR d FROM 1 WHILE d × d ≤ x:
            IF x % d = 0: add 1 (if d × d = x) or 2 to divisors
        IF divisors = 2: primes ← primes + 1
    PRINT primes
```

It follows the definition word for word, and 1 comes out right by itself (1 divisor). But it never stops early, so every number costs about √x steps. Near 10^6 that is about 10 times slower than the optimal code.

### Optimal

```text
READ T
REPEAT T TIMES:
    READ a, b
    count ← 0                (a fresh one for this question)
    FOR x FROM a TO b:
        IF x < 2: CONTINUE
        isPrime ← true
        FOR d FROM 2 WHILE d × d ≤ x:
            IF x % d = 0:
                isPrime ← false
                BREAK
        IF isPrime: count ← count + 1
    PRINT count
```

**A wrong turn: `int count = 0;` above the case loop.** Question 1 is right. From question 2 on, every count also carries the primes of all the earlier questions. The first sample prints `4` and `6`.

**Another wrong turn: no `x < 2` check.** For `x = 1` the divisor loop does not run at all, because `2 * 2 <= 1` is false. The flag stays true, and 1 is counted as prime.

> **Note:** A flag that starts as true and is only changed inside a loop is "true" for every input where the loop runs zero times. Always ask which inputs skip the loop. Here that is `x = 1`, and it needs its own rule.

## Writing The Solution

Check these before you submit:

- Is `count` declared inside the case loop, with `= 0`?
- Is `x < 2` skipped, so 1 is not counted?
- Is the divisor condition `d * d <= x`, with `<=`?
- Does `break` stop only the divisor loop?
- Does the range loop include both `a` and `b`?
- Do the samples print `4 2` and `0 1 0`, one per line?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:primes-range-dry-run]]

| tc | a | b | primes found | count printed |
|---|---|---|---|---|
| 1 | 1 | 10 | 2, 3, 5, 7 | 4 |
| 2 | 14 | 20 | 17, 19 | 2 |

At the start of question 2, `count` is 0 again. That is why line 2 is 2 and not 6.

**What is the time complexity?** O(S × √M), where S is the sum of the range lengths (at most 10^5) and M is the biggest `b` (at most 10^6). That is at most 10^5 × 1000 = 10^8 in the very worst case, but the `break` makes it much smaller: most numbers stop after a few tries. For the heaviest test, the 10^5 numbers just below 10^6, the code does about 9 × 10^6 tries, well under a second even in Python.

**What is the space complexity?** O(1): a few whole numbers and one flag.

**Interesting observations.**

- From 1 to 10^5 there are 9592 primes, and from 900001 to 10^6 there are 7224. Primes thin out slowly as numbers grow.
- The sum-of-lengths promise is what keeps this fast. Without it, 10^4 questions of `1 1000000` would mean 10^10 numbers to test.

**Common mistakes.**

- Not resetting `count` for each question.
- Counting 1 as prime.
- Writing `d * d < x`, which misses squares of primes like 4, 9, 25 and 49.
- Writing `break` and expecting it to leave the range loop too.
- Testing only with ranges that start above 1.

> **Note:** Good hand tests for a prime counter are `1 1`, `2 2`, a range with a square of a prime such as `24 28`, and 2 questions in a row. These four catch every mistake in the list above.

**Related problems.** `primes-count-trial` counts the primes from 1 to `n` with the same flag and `break`. `t-cases-is-prime` tests one number per case. `prime-check-flag` is the single-number prime test with a flag.

**Interview follow-up.** What if there were 10^5 questions, each over the whole range `1 1000000`? Testing every number again for each question is far too slow. Instead, mark the primes up to 10^6 once with a sieve, and keep a running count of primes up to each number. Then each question is one subtraction. That needs arrays, which come in the next stage.

**Reset `count` inside the case loop, skip `x < 2`, try divisors while `d * d <= x`, and let `break` stop only the divisor loop.**
