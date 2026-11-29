## Problem

**You get 2 whole numbers `a` (0 ≤ a ≤ 1000000000) and `b` (0 ≤ b ≤ 1000000). Print a^b mod 1000000007, using a `for` loop that multiplies `b` times. By the usual rule, 0^0 = 1.**

```text
Input:  3 4
Output: 81
```

A power is a product that repeats: a^b = a × a × … × a, with `b` copies of `a`. A `for` loop repeats a step a fixed number of times, so it fits well. The new idea here is the remainder. The true power is far too big for any box, so we keep only its remainder after each step.

## Understand The Problem

**Input.** One line with `a` and `b`. The starter has already read them.

- Can `b` be 0? **Yes.** Then the loop does not run at all, and the answer is 1. No multiplication has happened yet, and 1 is "nothing multiplied".
- Can `a` be 0? **Yes.** Then 0^b is 0 for every `b` from 1 up. But 0^0 is still 1, by the rule above.
- How big is the true power? With `a = 1000000000` and `b = 1000000` it has 9000000 digits. No `int` or `long long` can hold it.

**Output.** One whole number: the remainder when a^b is divided by 1000000007. It is always between 0 and 1000000006.

**Process.** Start `result` at 1. Repeat `b` times: multiply by `a`, then take the remainder.

> **Note:** The rule that makes this work: `(x × y) mod m` is the same as `((x mod m) × y) mod m`. So we may throw away the big part of `result` after every step, and the final remainder does not change.

## Coming Up With The Solution

Let us work out a few powers by hand.

**Example 1:** `3 4` → `81`

Why this example? It is the first sample, and it is small enough to check on paper. The loop runs 4 rounds: `result` goes 1 → 3 → 9 → 27 → 81. Every value is below 1000000007, so the remainder never changes anything. It shows the plain shape of the loop.

**Example 2:** `2 31` → `147483634`

Why this example? It is the second sample, and here the remainder matters. The true power is 2147483648. That is more than 1000000007, so we subtract 1000000007 twice: 2147483648 − 2000000014 = 147483634. It is also just past the largest `int`, 2147483647, so it reminds us which box to use.

**Example 3:** `0 0` → `1`

Why this example? The loop runs 0 rounds, because `i = 1; i <= 0` is false at once. So `result` keeps its start value 1. If you start `result` at 0, you print 0 here, and on every other input too.

**Example 4:** `1000000000 3` → `999999664`

Why this example? It tests the size of the product. After round 1, `result` is 1000000000. In round 2 we work out 1000000000 × 1000000000 = 10^18 before the remainder. That fits in a 64-bit `long long`, whose limit is about 9.2 × 10^18, but not in a 32-bit `int`.

Here is the trace of Example 1.

| i | result before | result × a | result after |
|---|---|---|---|
| 1 | 1 | 3 | 3 |
| 2 | 3 | 9 | 9 |
| 3 | 9 | 27 | 27 |
| 4 | 27 | 81 | 81 |

**Observations.**

- A product starts at 1, just like a sum starts at 0. 1 is the value that does not change a product.
- After each step `result` is less than 1000000007. And `a` is at most 1000000000. So `result × a` is less than about 1.000000007 × 10^18. A `long long` holds that safely.
- Because `a` is never more than 1000000000, it is already smaller than 1000000007. If a problem allowed a bigger `a`, you would first replace `a` with `a mod 1000000007`.

### Brute force

Python can hold whole numbers of any size. So the most literal way is: work out the full power a^b as one huge number, then take its remainder once.

```text
READ a, b
big ← a ^ b        (the exact power, every digit)
PRINT big mod 1000000007
```

It is a good check for small `b`. But for `b = 1000000` the number has millions of digits, so building it takes a lot of time and memory. And in C++, Java or C it does not work at all, because their boxes have a fixed size.

### Optimal

```text
READ a, b
result ← 1
FOR i FROM 1 TO b:
    result ← (result × a) mod 1000000007
PRINT result
```

The loop runs exactly `b` rounds, so `a` is multiplied in exactly `b` times. The remainder after each round keeps `result` small.

**A wrong turn: the remainder only at the end.** It is tempting to multiply `b` times and take the remainder once, at the end. In Python that is just slow. In C++ or Java the `long long` overflows very soon. For `3 40` the true power is about 1.2 × 10^19, above the 64-bit limit, so the value wraps around and the last remainder is wrong.

**Another wrong turn: `result` starts at 0.** Then every round does 0 × a = 0, and the program prints 0 for every input. For `3 4` it prints 0 instead of 81.

**A third wrong turn: `int` for the product.** If `result` and `a` are `int`, the product `result × a` is worked out in `int` too. For `1000000000 3`, round 2 needs 10^18, which does not fit, so the value is already broken before the `%` runs. Making only `MOD` a `long` does not help. The box that holds `result` must be 64-bit.

> **Note:** The `%` must come after the multiplication, inside the same round: `result = result * a % MOD`. In C++, Java, C and JavaScript, `*` and `%` have the same priority and run left to right, so this line means `(result * a) % MOD`.

## Writing The Solution

Check these before you submit:

- Does `result` start at 1?
- Is `result` a 64-bit box (`long long`, `long`, or `BigInt` in JavaScript)?
- Does the loop run exactly `b` rounds?
- Is the remainder taken in every round, not only at the end?
- Does `0 0` print 1, and `0 5` print 0?
- Does `2 31` print 147483634?

[[code-tabs]]

In JavaScript a normal `Number` holds whole numbers exactly only up to about 9 × 10^15. The product here can reach 10^18, so the JavaScript code uses `BigInt` (the `n` after a number).

## Testing / Reflection

Let us dry-run the code on the first sample, `3 4`.

[[visual:power-mod-dry-run]]

| Step | i | result |
|---|---|---|
| start | – | 1 |
| round 1 | 1 | 3 |
| round 2 | 2 | 9 |
| round 4 | 4 | 81 |

After 4 rounds `result` is 81, and 81 is printed.

**What is the time complexity?** O(b): one multiplication and one remainder per round. For `b = 1000000` that is a million small steps, fast in every language.

**What is the space complexity?** O(1): just `result`, `a`, `b` and `i`. The brute force needs memory for millions of digits.

**Interesting observations.**

- 1000000007 is a prime number that is close to 10^9. Many contests use it, because the remainder fits in an `int` while the product of 2 remainders still fits in a `long long`.
- For `a = 1` the answer is always 1, and for `a = 0` it is 0 unless `b = 0`. These quick cases are good tests.

**Common mistakes.**

- Starting `result` at 0.
- Taking the remainder only at the end.
- Using `int` for `result`, so `result × a` overflows.
- Running the loop `b − 1` or `b + 1` times.
- Forgetting that 0^0 is 1.

> **Note:** When you test, use the biggest `a` with a small `b` like 3. One round past 1000000000 shows at once whether your product box is wide enough.

**Related problems.** `count-sign-groups` also runs one simple step `n` times, there a decision, here a multiplication. `alternating-sum-n` keeps a running total, with a sign that flips each round.

**Interview follow-up.** What if `b` could be 10^18? A loop of 10^18 rounds is far too slow. The idea of fast power is to square: a^8 = ((a^2)^2)^2 needs only 3 multiplications instead of 8. Using the binary digits of `b`, you need only about 60 rounds. It still takes the remainder after every multiplication, exactly as here.

**Start the product at 1, multiply `b` times in a 64-bit box, and take the remainder inside every round so the number never grows too big.**
