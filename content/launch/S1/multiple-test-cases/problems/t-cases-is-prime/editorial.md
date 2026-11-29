## Problem

**Kalpana runs the number quiz at a school in Puri. `t` students come up one by one (1 ≤ t ≤ 500), and each one says a number `n` (1 ≤ n ≤ 10^9). For each student, print `YES` if `n` is prime and `NO` if it is not.**

```text
Input:  5
        7
        1
        12
        2
        25
Output: YES
        NO
        NO
        YES
        NO
```

You already know how to test one number for being prime. This problem asks for the same test `t` times in one run. The new part is the outer loop, and making sure nothing from one student leaks into the next.

## Understand The Problem

**Input.** Line 1 has `t`. Then come `t` lines, one number `n` on each. The starter is empty, so you read `t` and every `n` yourself.

- What is a prime? A whole number with exactly 2 divisors: 1 and itself. So 2, 3, 5, 7 and 97 are prime.
- Is 1 prime? **No.** It has only 1 divisor. This is the case that most often goes wrong.
- Is 2 prime? **Yes.** It is the only even prime.
- Can the same number come twice? **Yes.** Each student is a separate case, and the answer depends only on that student's `n`.
- How many lines do we print? Exactly `t`, one per student, in the same order.

**Output.** `t` lines, each `YES` or `NO`, in capital letters.

> **Note:** A number `n` that is not prime always has a divisor `d` with `d × d ≤ n`. If `n = a × b` with `a ≤ b`, then `a × a ≤ a × b = n`. So you only try `d` while `d * d <= n`, which is at most 31623 tries for `n = 10^9`.

## Coming Up With The Solution

For one number: start with `prime = (n >= 2)`. Try `d = 2, 3, 4, ...` while `d * d <= n`. If `d` divides `n`, set `prime` to false and `break`. Print `YES` or `NO`.

For `t` numbers: put all of that inside a loop that runs `t` times. The flag `prime` and the counter `d` belong to one student. They must be made fresh inside the loop.

**Example 1:** `t = 5`, numbers `7 1 12 2 25` → `YES NO NO YES NO`

Why this example? It is the first sample, and it has one of each kind. 7 is prime. 1 is the special case. 12 is caught at once by `d = 2`. 2 is prime even though the loop never runs, because `2 * 2 > 2`. 25 is caught only at `d = 5`, the square root.

**Example 2:** `t = 3`, numbers `999999937 1000000000 97` → `YES NO YES`

Why this example? It is the second sample. 999999937 is the largest prime below 10^9, so the loop runs all the way to `d = 31623`. This is the slowest kind of case. 10^9 stops at `d = 2`.

**Example 3:** `t = 4`, numbers `9 7 11 13` → `NO YES YES YES`

Why this example? The first answer is `NO`. If `prime` is made only once, before the outer loop, it stays false. Then 7, 11 and 13 all print `NO` too.

**Example 4:** `t = 3`, numbers `49 961 999002449` → `NO NO NO`

Why this example? Each one is the square of a prime: 7 × 7, 31 × 31 and 31607 × 31607. The only divisor to find is the square root. A loop with `d * d < n` stops one step too early and says `YES`.

| n | First divisor found | Answer |
|---|---|---|
| 7 | none | YES |
| 1 | none, but 1 < 2 | NO |
| 12 | 2 | NO |
| 2 | none | YES |
| 25 | 5 | NO |

**Observations.**

- The order of cases does not matter for the answers. Each case is solved alone.
- The `break` leaves only the inner `d` loop. The outer loop goes on to the next student.
- Every `n` is on its own line and has no extra numbers, so there is nothing left over to read.

### Brute force

Count all divisors of `n`. Go over `d` from 1 while `d * d <= n`. When `d` divides `n`, it brings a partner `n / d`, so add 2, or add 1 when `d * d == n`. The number is prime when the count is exactly 2.

```text
READ t
REPEAT t TIMES:
    READ n
    count ← 0
    d ← 1
    WHILE d * d <= n:
        IF n mod d = 0 THEN
            IF d * d = n THEN count ← count + 1
            ELSE count ← count + 2
        d ← d + 1
    PRINT YES if count = 2, else NO
```

It is correct, and it handles 1 by itself, since 1 has a count of 1. But it never stops early. For 10^9 it makes 31623 tries even though `d = 2` already settles it.

### Optimal

```text
READ t
REPEAT t TIMES:
    READ n
    prime ← (n >= 2)
    d ← 2
    WHILE d * d <= n:
        IF n mod d = 0 THEN
            prime ← false
            BREAK
        d ← d + 1
    PRINT YES if prime, else NO
```

**A wrong turn: the flag outside the loop.** It feels neat to write `bool prime = true;` once, at the top of `main`. Case 1 works. But the first time a case sets it to false, nobody sets it back. On Example 3 the program prints `NO` 4 times.

> **Note:** Make the per-case variables inside the outer loop: `prime` and `d`. Then each round starts clean, and you never need to remember a reset.

## Writing The Solution

Check these before you submit:

- Do you read `t` first, and then exactly `t` numbers?
- Is `prime` set inside the outer loop, to `n >= 2`?
- Is the inner test `d * d <= n`, with `<=`?
- Does the `break` leave only the inner loop?
- Do you print `YES` and `NO` in capitals, one per line?
- Does C++ use `"\n"` and not `endl`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:prime-cases-dry-run]]

| Case | n | d tried | prime | Printed |
|---|---|---|---|---|
| 1 | 7 | 2 | true | YES |
| 2 | 1 | none | false | NO |
| 3 | 12 | 2 | false | NO |
| 4 | 2 | none | true | YES |
| 5 | 25 | 2, 3, 4, 5 | false | NO |

For 7, the loop tries `d = 2` and stops at `d = 3`, since 3 × 3 = 9 > 7.

**What is the time complexity?** Each case takes at most √n steps, so the total is O(t × √n). In the worst case that is 500 × 31623, about 1.6 × 10^7 steps. C++ does that in a blink, and Python in about a second. That is why `t` is at most 500 here. With 10^4 cases of 10^9 each, you would need a faster method.

**What is the space complexity?** O(1): only `t`, `n`, `d` and `prime`.

**Interesting observations.**

- After testing `d = 2`, you could try only odd `d`. That halves the work.
- `d * d` never overflows here. The largest `d` tried is 31623, and 31623 × 31623 = 1000014129, which is still below 2^31 − 1.

**Common mistakes.**

- Saying `YES` for 1.
- Making `prime` once, before the outer loop.
- Using `d * d < n`, so squares like 25 look prime.
- Printing `Yes` or `yes` instead of `YES`.

> **Note:** When you test by hand, put a `NO` case first and a prime after it. That one input catches the missing reset at once.

**Related problems.** `prime-check-flag` is the same test for a single number. `next-prime-after` runs this test again and again until it finds a prime. `count-divisors-fast` uses the same √n idea to count divisors.

**Interview follow-up.** What if `t` were 10^5 and each `n` at most 10^6? Then it is better to mark all primes up to 10^6 once, with a sieve, and answer each case by a lookup. That needs an array, which comes in a later chapter.

**Read `t`, and for each case start a fresh `prime = (n >= 2)`, try `d` while `d * d <= n`, and `break` at the first divisor.**
