## Problem

**2 whole numbers `a` and `b`, each from 1 to 10^18. Print their greatest common divisor, using Euclid's loop: while `b` is not 0, replace `(a, b)` by `(b, a % b)`.**

```text
Input:  84 36
Output: 12
```

The greatest common divisor (gcd) is the largest number that divides both. For a floor of 84 by 36, tiles of side 12 fit exactly: 7 along one side and 3 along the other. The method is more than 2000 years old, and it is one of the best first `while` loops. You cannot say in advance how many rounds it needs. And each round has to update 2 variables at once, which is a classic place for a bug.

## Understand The Problem

**Input.** 2 numbers on one line. The starter has already read them into 64-bit variables.

- Can `a` be smaller than `b`? **Yes.** We will see that the loop fixes this by itself in its first round.
- Can they be equal? **Yes.** Then the answer is that number.
- How big? Up to 10^18, which needs `long long` / `long`. In JavaScript it needs `BigInt`, because Number is exact only up to about 9 × 10^15.

**Output.** One number, the gcd.

**Process.** While `b` is not 0: remember `r = a % b`, then move `b` into `a` and `r` into `b`. When `b` becomes 0, `a` holds the answer.

> **Note:** Why does this work? Any number that divides both `a` and `b` also divides `a % b`, because `a % b` is `a` minus some copies of `b`. So the pair `(b, a % b)` has exactly the same common divisors as `(a, b)`. The numbers shrink, but the answer never changes.

## Coming Up With The Solution

Let us run the loop by hand, the way Hemant tests his program on paper.

**Example 1:** `84 36` → `12`

(84, 36) → (36, 12) → (12, 0). The answer is 12.

Why this example? It is the first sample. 2 rounds, small numbers, and each step is easy to check by dividing.

**Example 2:** `12 36` → `12`

(12, 36) → (36, 12) → (12, 0).

Why this example? Here `a` is smaller. 12 % 36 is 12, so the first round simply swaps the 2 numbers. No `if` is needed to put the bigger one first.

**Example 3:** `17 5` → `1`

(17, 5) → (5, 2) → (2, 1) → (1, 0).

Why this example? The numbers share nothing but 1. The loop still ends, because the remainder is always smaller than `b`, so `b` keeps shrinking until it hits 0.

**Example 4:** `1000000000000000000 1` → `1`

(10^18, 1) → (1, 0).

Why this example? Euclid needs just 1 round. The slow subtraction way needs about 10^18 rounds here, which would take many years.

**Observations.**

- `b` gets strictly smaller every round, because `a % b < b`. A number that keeps shrinking and stays at 0 or above must reach 0. So the loop always ends.
- The answer is in `a` after the loop. `b` is 0 by then.
- The worst inputs are 2 neighbours in the Fibonacci numbers, like 679891637638612258 and 420196140727489673. Even they need only 85 rounds.

### Brute force

The most literal way: try every candidate `d` from the smaller number down to 1, and stop at the first one that divides both.

```text
READ a, b
d ← smaller of a and b
WHILE NOT (a % d == 0 AND b % d == 0):
    d ← d − 1
PRINT d
```

It is surely correct, but for 2 big numbers with gcd 1 it needs about 10^18 rounds. Our checker therefore uses Python's `math.gcd`, which is Euclid inside a library.

### Optimal

```text
READ a, b
WHILE b ≠ 0:
    r ← a % b
    a ← b
    b ← r
PRINT a
```

The 3 parts of the loop: the start is the given pair, the condition is `b ≠ 0`, and the change is the 3-line update that shrinks `b`.

**A wrong turn: the subtraction way.** Some books teach "subtract the smaller from the bigger until they are equal". It gives the right answer, because a difference keeps the common divisors too. But it moves in steps of `b`. For `1000000000000000000 1` it subtracts 1 about 10^18 times, so it runs out of time. The `%` does all those subtractions in a single operation.

**Another wrong turn: the wrong update order.** Writing `a = b;` and then `b = a % b;` looks natural. But after the first line, `a` already holds `b`, so the second line computes `b % b`, which is 0. The loop stops after 1 round and prints the second number: `84 36` gives 36.

> **Note:** When 2 variables must change "at the same time", save the value you still need in a third variable first. Here that is `r = a % b`, written before `a` is overwritten.

## Writing The Solution

Check these before you submit:

- Are `a` and `b` `long long` (C, C++), `long` (Java) or `BigInt` (JavaScript)?
- Is the condition `b != 0`?
- Do you compute `r = a % b` **before** `a = b`?
- Then `a = b` and `b = r`, in that order?
- Do you print `a`, not `b`, after the loop?
- In C, do you print with `%lld`?

[[code-tabs]]

In JavaScript, a `BigInt` zero is written `0n`, so the condition is `b !== 0n`. Print it with `toString()`.

## Testing / Reflection

Let us dry-run the code on the first sample, `84 36`.

[[visual:gcd-by-remainder-dry-run]]

| Round | a before | b before | r = a % b | a after | b after |
|---|---|---|---|---|---|
| 1 | 84 | 36 | 12 | 36 | 12 |
| 2 | 36 | 12 | 0 | 12 | 0 |
| check | 12 | 0 | – | – | stop |

After round 2, `b` is 0, the condition is false, and `12` is printed.

**What is the time complexity?** O(log(min(a, b))). Every 2 rounds, the bigger number at least halves, so the rounds grow only with the number of digits. For 10^18 that is fewer than 90 rounds. The subtraction way is O(max(a, b)) in the worst case.

**What is the space complexity?** O(1): `a`, `b` and `r`.

**Interesting observations.**

- The loop never needs an `if` to order the 2 numbers. The first round sorts them for free.
- The gcd of any number and 1 is 1, and the gcd of a number with itself is that number. Both are good quick tests.

**Common mistakes.**

- `int` for the numbers: 10^18 does not fit, and the loop works on wrong values.
- Overwriting `a` before the remainder is saved.
- Printing `b` after the loop, which is always 0.
- The subtraction loop, which is far too slow for big gaps.

> **Note:** After you write any update of 2 or more variables, trace 1 round by hand with small numbers. A single round shows an order bug at once.

**Related problems.** `collatz-steps` is also a loop that stops on a condition you cannot count in advance. `biggest-and-where` keeps a "best so far" value while it reads, another pattern of updating variables inside a loop.

**Interview follow-up.** Find the least common multiple (lcm) of `a` and `b`. Use `lcm = a / gcd * b`: divide first, so the middle value stays small. Still, for 2 big numbers that share little, the lcm itself can be above 10^18 and not fit in 64 bits, so ask the interviewer about the bounds.

**Save `a % b` first, shift the pair to `(b, a % b)`, stop when `b` is 0, and print `a`: a handful of rounds even for 10^18.**
