## Problem

**Given `n`, print `n!` (that is 1 × 2 × 3 × … × `n`) modulo 1000000007. By definition 0! = 1.**

```text
Input:  13
Output: 227020758
```

The factorial grows faster than any type can hold: 21! is already too big for a 64-bit number, and `n` here can be 1000000. So we do not want the factorial itself, only its remainder when divided by 1000000007. The loop is the easy part. The real skill is to keep the accumulator small in **every** round, so that no multiplication ever overflows.

## Understand The Problem

**Input.** One whole number `n`, with 0 ≤ n ≤ 1000000. The starter has already read it.

- Can `n` be 0? **Yes.** 0! is 1 by definition, so print `1`.
- What does "modulo 1000000007" mean? It means the remainder after dividing by 1000000007. For example, 13! = 6227020800, and 6227020800 % 1000000007 = 227020758.
- Why this odd number? 1000000007 is a prime that fits in an `int`. Contests use it so that answers stay small and checkable.
- How big is the answer? Always between 0 and 1000000006. But the product **before** the `%` can be close to 1000000007 × 1000000, about 10^15.

**Output.** One whole number: `n!` % 1000000007.

**Process.** Start a product at 1. Multiply by 1, 2, 3, … up to `n`, and take `% 1000000007` after every multiplication.

> **Note:** The rule that makes this work is: (a × b) % m = ((a % m) × b) % m. So you may take the remainder at any step, as often as you like, and the final remainder does not change.

## Coming Up With The Solution

Let us run the guest counts of Shagufta's wedding hall by hand. Keep a running product and watch its size.

**Example 1:** `5` → `120`

Why this example? It is the first sample. The product goes 1, 2, 6, 24, 120. All of these are smaller than 1000000007, so the `%` never changes anything here.

**Example 2:** `13` → `227020758`

Why this example? It is the second sample, and the first one where the `%` matters. 12! = 479001600 still fits, but 479001600 × 13 = 6227020800 is bigger than 1000000007, and also bigger than 2147483647, the largest `int`. The remainder is 227020758.

**Example 3:** `0` → `1`

Why this example? The loop runs zero times, so the answer is just the starting value of the product. That is why the product must start at 1, not at 0.

**Example 4:** `25` → `440732388`

Why this example? 25! has 26 digits. Without a `%` inside the loop, even a 64-bit product wraps around after 20!, and the final `%` is taken of a wrong number.

**Observations.**

- A product starts at 1, the value that does not change a product. A sum starts at 0 for the same reason.
- After each `%`, the product is below 1000000007. Times `i`, which is at most 1000000, it stays below about 10^15. That fits easily in 64 bits.
- In 32 bits it does not fit: already 479001600 × 13 overflows an `int`.
- The loop counter `i` runs from 1 to `n`, so the body runs exactly `n` times.

### Brute force

Compute the exact factorial first, then take the remainder once:

```text
full ← 1
i ← 2
WHILE i ≤ n:
    full ← full × i
    i ← i + 1
PRINT full % 1000000007
```

In Python this is correct, because Python integers can grow without limit. That makes it a good checker for small `n`. But the number gets enormous: 1000000! has more than 5 million digits, and multiplying such numbers is very slow. In C, C++ and Java it is simply wrong, because `full` overflows after 20!.

### Optimal

```text
READ n
ans ← 1
i ← 1
WHILE i ≤ n:
    ans ← (ans × i) % 1000000007
    i ← i + 1
PRINT ans
```

The 3 parts of the loop are clear: `i` starts at 1, the condition is `i ≤ n`, and the change is `i ← i + 1`. The accumulator `ans` is reduced in the same line where it grows, so it never gets big.

**A wrong turn: `%` only at the end.** It is tempting to multiply everything first and take the remainder once, as the brute force does. In a 64-bit `long`, 21! = 51090942171709440000 does not fit. The product wraps around silently, and the final `%` gives a wrong number. For 25 it prints something other than 440732388, and no error message warns you.

**Another wrong turn: an `int` product.** Writing `int ans` and `ans = ans * i % 1000000007` looks safe, because the `%` is right there. But `ans * i` is worked out **before** the `%`, and in `int`. For 13 that is 479001600 × 13, which overflows, so even the sample fails.

> **Note:** A `%` protects you only if the multiplication before it fits. Check the largest value of the expression **before** the `%`, not after it.

## Writing The Solution

Check these before you submit:

- Does `ans` start at 1, not at 0?
- Is `ans` a `long long` (C, C++) or `long` (Java)?
- Is the `%` inside the loop, in the same line as the multiplication?
- Does the loop run for `i` = 1 to `n`, with `i ≤ n`?
- For `n` = 0, do you print `1`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `5`.

[[visual:factorial-dry-run]]

| Round | i | ans after | what happens |
|---|---|---|---|
| 1 | 1 | 1 | 1 × 1 = 1 |
| 2 | 2 | 2 | 1 × 2 = 2 |
| 3 | 3 | 6 | 2 × 3 = 6 |
| 4 | 4 | 24 | 6 × 4 = 24 |
| 5 | 5 | 120 | 24 × 5 = 120 |
| stop | 6 | 120 | 6 ≤ 5 is false; print `120` |

Here no `%` changed anything. For 13 the 13th round is the first where it does: 479001600 × 13 = 6227020800 becomes 227020758.

**What is the time complexity?** O(n): one multiplication and one `%` per round, at most 1000000 rounds. The space is O(1). The brute force also has `n` rounds, but each one multiplies a huge number, so it is far slower.

**Interesting observations.**

- In JavaScript a plain `Number` is enough here, because `ans × i` stays below 2^53. If `n` could be larger, you would need `BigInt` or a smarter multiplication.
- For `n` ≥ 1000000007 the answer would be 0, because the product would contain 1000000007 itself. Our `n` is far below that, so the answer is never 0.
- The same "reduce in every round" idea works for sums too: `(a + b) % m` can be taken after every addition.

**Common mistakes.**

- Starting the product at 0, so every answer is 0.
- Taking `%` only at the end, after the product has already overflowed.
- Using `int` for `ans`, so `ans * i` overflows before the `%`.
- Looping `while (i < n)`, which stops 1 round early and prints (`n` − 1)! instead.
- Forgetting `i++`, which loops forever.

> **Note:** Overflow gives no error. The program runs, prints a confident wrong number, and the judge says Wrong Answer. Test the largest input with a slow checker whenever a product or sum can grow.

**Related problems.** `digits-last-to-first` is another loop where 64-bit variables are needed. `collatz-steps` is a loop whose number of rounds is hard to predict, unlike this one with exactly `n` rounds.

**Interview follow-up.** How would you answer many questions, like 0! to 1000000! for 100000 different `n`? Computing each one again is too slow. Later, with arrays, you can fill a table once, where `fact[i] = fact[i − 1] × i % 1000000007`, and then answer each question at once.

**Start the product at 1, keep it in 64 bits, and take `% 1000000007` after every single multiplication.**
