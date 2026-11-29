## Problem

**Mahima writes a number `n` on the board (2 ≤ n ≤ 10^12). Print its smallest divisor greater than 1. Try `d = 2, 3, 4, …`, `break` at the first hit, and stop trying once `d × d > n`. If no `d` divides `n`, then `n` is prime and the answer is `n` itself.**

```text
Input:  143
Output: 11
```

This is the first problem of the chapter, and it shows the main job of `break`: stop a search the moment you have found what you want. It also needs a plan for the case where the search finds nothing.

## Understand The Problem

**Input.** One whole number `n`. The starter has already read it into a 64-bit box (`long long` in C and C++, `long` in Java).

- Can `n` be even? **Yes.** Then the answer is 2 at once, because 2 is the smallest number greater than 1.
- Can `n` be prime, like 97? **Yes.** Then nothing between 2 and 96 divides it, and the answer is 97.
- Can `n` be a perfect square, like 49? **Yes.** Its smallest divisor is 7, and 7 × 7 is exactly 49. Remember this case.
- Can `n` be huge? It goes up to 10^12. That does not fit in a 32-bit `int`, whose largest value is about 2.1 × 10^9.

**Output.** One number: the smallest `d` greater than 1 with `n % d == 0`.

> **Note:** There is always an answer, because `n` divides itself. So the output is never empty and never 0. A program that prints nothing for a prime has a missing branch, not a missing answer.

## Coming Up With The Solution

The first idea is the plain one. Try `d = 2`, then 3, then 4, and so on. The first `d` that divides `n` is the smallest one, because we try them in increasing order. As soon as we see it, we `break`: trying bigger numbers cannot give a smaller answer.

The problem is the prime case. For a prime near 10^12, the plain loop runs all the way to `n`. That is about 10^12 rounds, and it is far too slow.

The fix is one fact about pairs. If `n` is not prime, we can write `n = a × b` with `2 ≤ a ≤ b`. Then `a × a ≤ a × b = n`. So a number that is not prime always has a divisor `a` with `a × a ≤ n`. Turn it around: if no `d` with `d × d ≤ n` divides `n`, then `n` is prime. We can stop the search at `d × d > n` and answer `n`.

**Example 1:** `143` → `11`

Why this example? It is the first sample. No number from 2 to 10 divides 143, so the loop goes on. At `d = 11`, 143 % 11 = 0, because 11 × 13 = 143. We `break` and print 11. The loop did 10 rounds, not 142.

**Example 2:** `1000003` → `1000003`

Why this example? It is the second sample, and it is prime. The loop tries `d` from 2 to 1000, because 1001 × 1001 = 1002001 is more than 1000003. No `d` divides it, so no `break` happens. The answer keeps its first value, `n`, and we print 1000003.

**Example 3:** `49` → `7`

Why this example? 49 is the square of a prime. The loop must try `d = 7`, where 7 × 7 = 49 is equal to `n`. If you write `d * d < n`, the loop stops at 6, finds nothing, and prints 49. That is wrong.

**Example 4:** `2` → `2`

Why this example? The smallest input. At `d = 2`, 2 × 2 = 4 is already more than 2, so the loop body never runs. The answer stays at `n`, which is 2. This is right: 2 is prime.

| n | Rounds | First hit | Printed |
|---|---|---|---|
| 143 | 10 | 11 | 11 |
| 1000003 | 999 | none | 1000003 |
| 49 | 6 | 7 | 7 |
| 2 | 0 | none | 2 |

**Observations.**

- The first hit is always a prime. If it were not, one of its own smaller divisors would divide `n` too, and the loop would have stopped there first.
- For an even `n` the loop ends after 1 round. The long runs happen only for primes and for numbers like 999966000289 whose smallest divisor is large.
- The loop runs at most about `√n` rounds: 10^6 for 10^12.

### Brute force

Try every `d` from 2 up to `n`, and `break` at the first hit.

```text
READ n
d ← 2
WHILE d ≤ n:
    IF n MOD d = 0 THEN BREAK
    d ← d + 1
PRINT d
```

This needs no special case: for a prime, the loop reaches `d = n`, which divides `n`, and stops there. It is a good check for small `n`. But for a prime near 10^12 it runs about 10^12 rounds, and the judge stops it after 1 second.

### Optimal

```text
READ n
answer ← n
d ← 2
WHILE d × d ≤ n:
    IF n MOD d = 0 THEN
        answer ← d
        BREAK
    d ← d + 1
PRINT answer
```

The value `answer ← n` before the loop is the **fallback**. It is what we print if the loop ends without a `break`. A hit replaces it with `d`. So both ways out of the loop lead to the same print line.

**A wrong turn: printing inside the loop.** It is tempting to write `print d` next to the `break` and nothing after the loop. That works for 143. For 1000003 the `if` is never true, so the program prints nothing at all. The loop has two exits, and each one needs an answer.

**Another wrong turn: an `int` for `d`.** If `d` is an `int`, then `d * d` is worked out as an `int`. At `d = 46341` the product is past the `int` limit and wraps to a negative number. A negative number is always `≤ n`, so for a big prime the loop never stops. Make `d` a `long long` (or `long` in Java).

> **Note:** `break` leaves only the loop. The line right after the loop runs next, so put the print there, once, and let both exits reach it.

## Writing The Solution

Check these before you submit:

- Is `n` read into a 64-bit box, and is `d` 64-bit too?
- Does `d` start at 2, not 1? (1 divides everything, so you would always print 1.)
- Is the condition `d * d <= n`, with `<=`, so that 49 gives 7?
- Is `answer` set to `n` before the loop?
- Is there a `break` right after `answer = d`, so a bigger divisor cannot replace it?
- Does `143` print 11, and `1000003` print 1000003?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `143`.

[[visual:smallest-divisor-dry-run]]

| d | d × d | 143 % d | What happens |
|---|---|---|---|
| 2 | 4 | 1 | go on |
| 3 | 9 | 2 | go on |
| 5 | 25 | 3 | go on |
| 7 | 49 | 3 | go on |
| 11 | 121 | 0 | `answer = 11`, `break` |

The rows for 4, 6, 8, 9 and 10 are left out; none of them divides 143 either. After the `break` the program prints 11.

**What is the time complexity?** O(√n) in the worst case, when `n` is prime or its smallest divisor is near `√n`: about 10^6 rounds for 10^12. For most numbers the `break` comes much sooner. The brute force is O(n) for a prime.

**What is the space complexity?** O(1): just `n`, `d` and `answer`.

> **Note:** In Python, `break` and `while` work the same way. The Python code uses `while d * d <= n` because a `for i in range(...)` needs its end before it starts.

**Common mistakes.**

- No fallback: printing only inside the loop, so a prime prints nothing (or 0).
- Looping up to `n` with no `d × d` stop: right, but too slow for big primes.
- An `int` `d`, so `d * d` overflows and the loop never ends.
- Writing `d * d < n`, so squares of primes like 49 print themselves.
- Starting at `d = 1`, which always prints 1.

**Related problems.** `prime-check-flag` asks a yes/no question with the same loop: it uses a flag where this problem uses `answer`. `skip-negative-sum` is the partner of `break`: it uses `continue` to skip some values and keep going.

**Interview follow-up.** How would you print all the prime factors of `n`, like 2 2 3 for 12? Find the smallest divisor `d`, print it, divide `n` by `d`, and repeat until `n` is 1. Each new search can start from the last `d`, since smaller numbers can no longer divide.

**Search `d = 2, 3, 4, …` while `d * d <= n` with a 64-bit `d`, `break` at the first hit, and keep `answer = n` as the fallback for a prime.**
