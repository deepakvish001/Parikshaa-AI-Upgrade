## Problem

**Kalyani types a locker code `n` (1 ≤ n ≤ 10^12). Print `PRIME` if `n` is prime and `NOT PRIME` if it is not. Keep the answer in a flag: set it before the loop, change it at the first divisor and `break`, and print after the loop. 1 is not prime.**

```text
Input:  49
Output: NOT PRIME
```

This problem is about the **flag** pattern. One `d` that does not divide `n` proves nothing. Only after every `d` has failed can we say "prime". A flag is how a program waits for that moment.

## Understand The Problem

**Input.** One whole number `n`, the code. The starter has already read it into a 64-bit box (`long long` in C and C++, `long` in Java).

- Can `n` be 1? **Yes.** 1 is not prime: a prime has exactly 2 divisors, and 1 has only 1.
- Can `n` be 2? **Yes.** 2 is prime, the only even prime.
- Can `n` be the square of a prime, like 49? **Yes.** Its only divisor between 1 and 49 is 7, and 7 × 7 = 49 exactly.
- Can `n` be huge? It goes up to 10^12, which needs 64 bits.

**Output.** One line: `PRIME` or `NOT PRIME`, in capital letters, with one space in `NOT PRIME`.

> **Note:** A number `n ≥ 2` is prime when no `d` from 2 to `n - 1` divides it. As in `smallest-divisor-break`, it is enough to try `d` while `d × d ≤ n`: if `n = a × b` with `2 ≤ a ≤ b`, then `a × a ≤ n`, so the small partner `a` is always tried.

## Coming Up With The Solution

The flag pattern has three steps:

1. **Before the loop**, set the flag to the answer you would give if nothing is found. Here `isPrime = true` means "no divisor found yet". Because 1 is not prime, set it to false for `n = 1`.
2. **Inside the loop**, at the first `d` that divides `n`, set `isPrime = false` and `break`. One divisor is enough.
3. **After the loop**, look at the flag and print.

**Example 1:** `49` → `NOT PRIME`

Why this example? It is the first sample, and it is the trap for the loop condition. We try `d = 2` to 6: none divides 49. At `d = 7`, `7 × 7 = 49 ≤ 49`, so the loop still runs, and 49 % 7 = 0. The flag becomes false and we `break`. With `d * d < n`, the loop stops at 6 and says `PRIME`.

**Example 2:** `97` → `PRIME`

Why this example? It is the second sample. We try `d` from 2 to 9 (since 10 × 10 = 100 > 97). No `d` divides 97, so the flag is never touched. After the loop it is still true, and we print `PRIME`.

**Example 3:** `1` → `NOT PRIME`

Why this example? At `d = 2`, `2 × 2 = 4 > 1`, so the loop never runs. If the flag simply starts at true, the program says 1 is prime. That is why 1 needs its own line before the loop.

**Example 4:** `35` → `NOT PRIME`

Why this example? It shows why we must not decide inside the loop. At `d = 2`, 35 % 2 = 1. Code that prints `PRIME` right there is wrong: 35 = 5 × 7. The flag waits, and at `d = 5` it becomes false.

| n | Rounds | Divisor found | Flag after | Output |
|---|---|---|---|---|
| 49 | 6 | 7 | false | NOT PRIME |
| 97 | 8 | none | true | PRIME |
| 1 | 0 | none | false | NOT PRIME |
| 35 | 4 | 5 | false | NOT PRIME |

**Observations.**

- The `break` does not change the answer. Without it the flag would still end false. The `break` only saves time: an even `n` near 10^12 stops after 1 round.
- The flag is set to false in two places (for 1, and at a divisor), but it is never set back to true.
- For a prime near 10^12 the loop runs about 10^6 rounds, which is quick.

### Brute force

Count all the divisors of `n` from 1 to `n`. A prime has exactly 2.

```text
READ n
count ← 0
FOR d FROM 1 TO n:
    IF n MOD d = 0 THEN count ← count + 1
IF count = 2 THEN PRINT "PRIME" ELSE PRINT "NOT PRIME"
```

This needs no flag and no `break`, and it even gets 1 right on its own (1 has 1 divisor). It is a good check for small `n`. For `n` near 10^12 it needs about 10^12 rounds, which is far too slow.

### Optimal

```text
READ n
isPrime ← true
IF n = 1 THEN isPrime ← false
d ← 2
WHILE d × d ≤ n:
    IF n MOD d = 0 THEN
        isPrime ← false
        BREAK
    d ← d + 1
IF isPrime THEN PRINT "PRIME" ELSE PRINT "NOT PRIME"
```

**A wrong turn: starting the flag at false.** Some code writes `isPrime = false` at the top and sets it to false again at a divisor. Nothing ever sets it to true, so every input prints `NOT PRIME`, even 97. The start value must be the answer for "nothing found", and for a prime check that is true.

**Another wrong turn: deciding inside the loop.** Code like "if `n % d == 0` print `NOT PRIME`, else print `PRIME`" answers after one `d`. For 35 it says `PRIME` at `d = 2`. Never print the yes-answer from inside a search loop; wait until the loop is over.

> **Note:** A flag that is reused, for example in a program that checks many numbers one after another, must be set again before each new search. A flag left false from the last number makes the next prime look not prime.

## Writing The Solution

Check these before you submit:

- Is the flag set to true before the loop, and to false for `n = 1`?
- Does `d` start at 2, and is `d` 64-bit?
- Is the condition `d * d <= n`, so that 49 is caught at 7?
- Is there a `break` right after the flag is set to false?
- Is the print after the loop, not inside it?
- Are the words exactly `PRIME` and `NOT PRIME`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `49`.

[[visual:prime-flag-dry-run]]

| d | d × d | 49 % d | isPrime |
|---|---|---|---|
| 2 | 4 | 1 | true |
| 3 | 9 | 1 | true |
| 4 | 16 | 1 | true |
| 5 | 25 | 4 | true |
| 6 | 36 | 1 | true |
| 7 | 49 | 0 | false, `break` |

After the `break`, the flag is false, so `NOT PRIME` is printed.

**What is the time complexity?** O(√n) in the worst case, when `n` is prime: about 10^6 rounds for 10^12. When `n` has a small divisor, the `break` comes early. The brute force is O(n).

**What is the space complexity?** O(1): just `n`, `d` and the flag.

> **Note:** In Python the flag is a `bool` too: `is_prime = True`. Python has no `do-while`, but this loop does not need one: a `while d * d <= n` loop may run 0 times, and for `n` from 1 to 3 it runs 0 times, as it should.

**Common mistakes.**

- Calling 1 prime, because the loop never runs and the flag stays true.
- Starting the flag at false, so every number is `NOT PRIME`.
- Writing `d * d < n`, so 49 and 999966000289 come out `PRIME`.
- Printing inside the loop after one `d`.
- An `int` `d`, whose `d * d` overflows for big primes.

**Related problems.** `smallest-divisor-break` is the same loop, but it keeps the divisor itself instead of a yes/no flag. `first-negative-position` uses a flag (or a "not found yet" value) to remember where the first negative number was.

**Interview follow-up.** How would you count all the primes up to 10^6? Checking each number with this loop works, but it is slow. A faster idea crosses out the multiples of 2, 3, 5 and so on in a table; it needs an array, which comes later.

**Set the flag to "prime" (but false for 1), loop `d` while `d * d <= n`, set it to false and `break` at the first divisor, and decide only after the loop.**
