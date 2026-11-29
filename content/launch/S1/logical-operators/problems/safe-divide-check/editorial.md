## Problem

**2 whole numbers `a` and `b` (each from −10^9 to 10^9, and `b` can be 0). Print `YES` if `b != 0 && a % b == 0`, otherwise print `NO`.**

```text
Input:  84 7
Output: YES
```

The check `a % b == 0` is easy. The hard part is the one input where it must never run: `b = 0`. This problem is about **short-circuit**. In `A && B`, if `A` is false, `B` is not run at all. So the order of the 2 parts is not a matter of style. One order is safe, and the other order crashes.

## Understand The Problem

**Input.** One line with 2 whole numbers. The starter has already read them into `int` variables `a` and `b`.

- What does "b divides a" mean? `a` is `b` times some whole number. Then the remainder `a % b` is 0.
- What if `b` is 0? Dividing by 0 has no answer. In C and C++, `a % 0` kills the program with a signal. In Java it throws `ArithmeticException`. The statement says: for `b = 0`, print `NO`.
- What if `a` is 0 and `b` is not? Then the answer is `YES`. 0 = `b` × 0, and `0 % b` is 0.
- What about negative numbers? `-12 % 4` is 0 (in JavaScript, `-0`, which still equals 0). `-35 % 6` is not 0 in any language. The sign of a non-zero remainder changes between languages, but whether it is 0 does not.

**Output.** One word on one line: `YES` or `NO`.

**Process.** First make sure `b` is not 0. Only then take the remainder and compare it with 0.

> **Note:** A check that protects the next check is called a **guard**. Here the guard is `b != 0`, and it protects `a % b`. A guard goes on the left of `&&`, so it runs first.

## Coming Up With The Solution

Let us try the checker by hand.

**Example 1:** `84 7` → `YES`

Why this example? It is the first sample. The guard `7 != 0` is true, so `84 % 7` runs. 84 = 7 × 12, so the remainder is 0. Both parts are true.

**Example 2:** `50 0` → `NO`

Why this example? It is the second sample, and the reason this problem exists. The guard `0 != 0` is false. `&&` already knows the answer is false, so it stops. `50 % 0` is never computed. No crash.

**Example 3:** `-35 6` → `NO`

Why this example? A negative `a` that is not a multiple. In C++ and Java, `-35 % 6` is `-5`. In Python it is 1. Different numbers, but neither is 0, so every language says `NO`.

**Example 4:** `0 0` → `NO`

Why this example? It looks like a case where "0 divides 0" might be true. The rule does not care: `b` is 0, so the guard is false, and the answer is `NO`. This test also catches a program with the guard in the wrong place.

**Observations.**

- The rule is an `&&` of 2 parts, and only one order of the parts is safe.
- When the guard is false, the answer is already known: `NO`.
- Only "is the remainder 0?" matters, so the sign rules of `%` for negative numbers do not change the answer.

### Brute force

Handle `b = 0` with its own `if`, then check the division by multiplying back:

```text
READ a, b
IF b == 0:
    PRINT "NO"
ELSE:
    q ← a / b        (whole-number division)
    IF q × b == a:
        PRINT "YES"
    ELSE:
        PRINT "NO"
```

This is safe, because the division sits inside the `else`. It is the long form of a guard: the outer `if` does what `&&` does in one line. It works, but it takes 2 levels of `if` and an extra variable.

### Optimal

```text
READ a, b
nonzero ← (b != 0)
ok      ← nonzero AND (a % b == 0)     (stop if nonzero is false)
IF ok:
    PRINT "YES"
ELSE:
    PRINT "NO"
```

In one line of C++ or Java: `if (b != 0 && a % b == 0)`. On `84 7`, both parts are true. On `50 0`, the left part is false and the right part is skipped.

**A wrong turn: the guard last.** The same 2 parts, the other way round:

```text
if (a % b == 0 && b != 0)
```

Read as maths, it means the same thing. But code runs left to right. For `13 0`, `13 % 0` runs first. In C++ the program is killed by the signal SIGFPE ("floating point exception", even though no decimals are involved). In Java it stops with `ArithmeticException: / by zero`. The sample `50 0` already shows this bug. Without that sample, the program would pass every test with `b != 0`.

> **Note:** In C and C++, dividing by 0 is undefined behaviour. On most computers it crashes, but the language does not promise that. Never count on the crash. Count on the guard.

**Another wrong turn: `||`.** `b != 0 || a % b == 0` looks close. But `||` stops at the first true. So for any `b` that is not 0, the whole condition is true, and `-15 4` prints `YES`. And when `b` is 0, the left side is false, so `||` goes on to `a % 0`. In C++ and Java that crashes. In JavaScript, `-15 % 0` is `NaN`, so it quietly prints `NO`.

## Writing The Solution

Check these before you submit:

- Is `b != 0` on the **left** of `&&`?
- Is the join `&&`, not `||`?
- Do you compare the remainder with 0, using `== 0`, not with 1 or `-1`?
- Does `0 0` print `NO`, and `0 5` print `YES`?
- Do you print `YES` and `NO` in capital letters?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `84 7`.

[[visual:divide-dry-run]]

| Step | a | b | nonzero | ok |
|---|---|---|---|---|
| read | 84 | 7 | – | – |
| guard | 84 | 7 | true | – |
| check | 84 | 7 | true | true |

Then `YES` is printed. On the second sample, `50 0`, the guard row shows false, and the check row stays false without any `%` being done.

**What is the time complexity?** O(1). One comparison and at most one remainder. The brute force is O(1) too.

**What is the space complexity?** O(1): 2 numbers and 2 flags.

**Interesting observations.**

- Short-circuit is not only a speed trick. Here it decides if the program crashes.
- `||` has the same habit: in `A || B`, if `A` is true, `B` is skipped. So the test for `NO` can be written safely too: `b == 0 || a % b != 0`. It is De Morgan's flip of our test, and the guard is still on the left.
- `b = -1` and `b = 1` divide every number, and `b = 0` divides none, by our rule.

**Common mistakes.**

- The guard on the right: `a % b == 0 && b != 0`.
- `||` instead of `&&`.
- Testing the remainder with `== 1` or `> 0` for "not divisible", which breaks on negative numbers.
- Forgetting the guard entirely, so every `b = 0` crashes.

> **Note:** Whenever you write `/` or `%` with a divisor that comes from the input, ask: "can this be 0?". If yes, put the guard in front with `&&`. You will use the same idea in S2 to check that an index is inside an array before reading it.

**Related problems.** `same-parity-both` uses `% 2` and the sign trap of negative remainders. `intervals-overlap` joins 2 comparisons with `&&` to test if 2 ranges meet.

**Interview follow-up.** How would you check that `b` divides `a` **and** the quotient `a / b` is even? Put the guard first, then the divisibility check, then the even check: `b != 0 && a % b == 0 && (a / b) % 2 == 0`. Each part is only run when all the parts on its left are true.

**Put the guard `b != 0` first, so short-circuit never lets `a % 0` run.**
