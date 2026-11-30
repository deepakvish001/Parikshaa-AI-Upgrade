## Problem

**Read a whole number `n` from 1 to 10^18. Print the product of all its digits. A single 0 digit makes the product 0.**

```text
Input:  2345
Output: 120
```

This is the digit loop from the lesson with one small change: we multiply instead of add. The loop takes the last digit with `n % 10`, uses it, and drops it with `n / 10`. Two details decide if your answer is right: the start value of the product, and the type that holds it.

## Understand The Problem

**Input.** One whole number `n`, the ticket number. The starter has already read it into a 64-bit variable called `n`.

- Can `n` be 0? **No.** The smallest ticket is 1. So the loop always runs at least once.
- Can `n` have a 0 digit inside, like 507? **Yes.** Then the score is 0.
- Can `n` be 10^18? **Yes.** That is 1 followed by 18 zeros, so its product is 0.
- How big can the product get? The biggest product comes from 18 nines: 9^18 = 150094635296999121. That is about 1.5 · 10^17.

**Output.** One line with one whole number: the product of the digits.

**Process.** Start with `prod = 1`. While `n` is more than 0, multiply `prod` by the last digit, then drop that digit.

> **Note:** A product must start at 1, because 1 is the number that changes nothing when you multiply by it. A sum starts at 0 for the same reason: adding 0 changes nothing.

## Coming Up With The Solution

Let us multiply some tickets by hand, one digit at a time, from the right.

**Example 1:** `2345` → `120`

Why this example? It is the first sample. The digits come out as 5, 4, 3, 2. The product grows 5, 20, 60, 120. The order does not matter for a product, so reading from the right is fine.

**Example 2:** `507` → `0`

Why this example? It is the second sample. The digits are 7, 0, 5. After 7 the product is 7. Then the 0 makes it 0, and nothing can bring it back. A 0 anywhere gives 0.

**Example 3:** `7` → `7`

Why this example? It has one digit. The loop runs once: `prod` = 1 · 7 = 7. Then `n` becomes 0 and the loop stops. A 1-digit ticket scores its own digit.

**Example 4:** `999999999999999999` → `150094635296999121`

Why this example? It is the biggest possible product. Nine times nine, 18 times, is 9^18. An `int` stops at 2147483647, which is only about 2 · 10^9. A product of just 10 nines, 3486784401, is already too big for it.

**Observations.**

- Every digit is met exactly once, so the loop runs once per digit.
- The product never shrinks below 1 unless a digit is 0. Then it is 0 for good.
- A digit 1 does not change the product. So 111111111111111111 gives 1.
- Only the product and `n` need 64 bits. Each digit `d` is from 0 to 9.

### Brute force

Treat the number as text and multiply its characters:

```text
READ n as text
prod ← 1
FOR each character ch in the text:
    prod ← prod × (ch as a number)
PRINT prod
```

In Python this is easy, because `int(ch)` turns `"4"` into 4 and Python numbers never overflow. Our test tool uses it as a checker. But it skips the arithmetic of the digit loop, which is the skill of this chapter. In C there is no such short way.

### Optimal

```text
READ n          (64-bit)
prod ← 1
WHILE n > 0:
    d ← n mod 10
    prod ← prod × d
    n ← n / 10
PRINT prod      (64-bit)
```

Each round does three things: take the last digit, multiply it in, drop it. When `n` reaches 0, all digits are used, and `prod` holds the answer.

**A wrong turn: starting at 0.** The digit sum in the lesson starts at `sum = 0`. It is easy to copy that habit and write `prod = 0`. But 0 times anything is 0. The program then prints 0 for every ticket. It even passes the sample 507, which hides the bug. The sample 2345 catches it: 0 instead of 120.

**Another wrong turn: an `int` product.** The loop is correct, but `prod` is an `int`. For short tickets it works. For `99999999999`, the right product is 31381059609, more than 2147483647. In Java the value silently wraps around and prints a strange number. In C and C++ the result is just as wrong. No error appears, so only a test with many big digits shows it.

> **Note:** Before you choose a type, ask: "What is the biggest value this variable can take?" Here it is 9^18, about 1.5 · 10^17. A 64-bit type holds up to about 9.2 · 10^18, so it is safe.

**Can we stop early at a 0?** Yes: once `prod` is 0, it stays 0. But this chapter does not use `break` yet, and the loop runs at most 19 rounds anyway. Stopping early saves nothing that matters here.

## Writing The Solution

Check these before you submit:

- Is `n` a `long long` (C, C++) or `long` (Java)? In C, is it read and printed with `%lld`?
- Does `prod` start at 1?
- Is `prod` also 64-bit, not `int`?
- Does each round take `n % 10`, multiply, and then do `n / 10`?
- Is the condition `n > 0`?
- Is the product printed once, after the loop?

[[code-tabs]]

In JavaScript, a `Number` keeps only about 15 to 16 digits exactly. Both 10^18 and 9^18 pass that, so the code uses `BigInt`: write the ten as `10n` and the start value as `1n`.

## Testing / Reflection

Let us dry-run the code on the first sample, `2345`.

[[visual:product-dry-run]]

| Round | n before | d | prod after | n after |
|---|---|---|---|---|
| 1 | 2345 | 5 | 5 | 234 |
| 2 | 234 | 4 | 20 | 23 |
| 3 | 23 | 3 | 60 | 2 |
| 4 | 2 | 2 | 120 | 0 |

Now `n` is 0, `0 > 0` is false, and the loop stops. The program prints 120. That matches 2 · 3 · 4 · 5 = 120 written left to right.

**What is the time complexity?** O(d), where `d` is the number of digits: at most 19 rounds, even for 10^18. Each round is a few cheap steps.

**What is the space complexity?** O(1): just `n`, `d` and `prod`.

**Interesting observations.**

- The tests sit where bugs hide: a 0 at the end (10), zeros in the middle (100000000000000001), all ones, the largest `int`, and runs of nines that break a 32-bit product.
- The same loop shape gives a count, a sum, a biggest digit or a product. Only the start value and one line change. This table from the lesson is worth remembering.
- Since 10^18 has a 0 in it, the biggest input does not give the biggest product. The biggest product comes from the biggest digits, not the biggest number.

**Common mistakes.**

- Starting `prod` at 0, so every answer is 0.
- Keeping `prod` in an `int`, so long tickets of big digits wrap around.
- Printing with `%d` in C instead of `%lld`.
- Dropping the digit before using it, so the last digit is lost and a fake 0 digit may appear.
- Writing `n % 10` where `n / 10` should be, so `n` never shrinks and the loop never ends.

> **Note:** Test the special digits first: 0 and 1. A 0 should make the answer 0, and a 1 should change nothing. If both behave, the loop is very likely right.

**Related problems.** `even-odd-digit-count` walks the same digits but sorts each one into one of 2 counters. `armstrong-number-check` also multiplies, but it raises each digit to a power and adds the results.

**Interview follow-up.** How would you find the product of only the non-zero digits, so that 507 gives 35? Inside the loop, multiply only when `d` is not 0. Then ask: what should a ticket with only zeros give, and what does your start value of 1 print for it?

**Multiply the digits with `prod = 1` and `prod = prod * (n % 10)` while `n > 0`; keep both `n` and `prod` in 64 bits.**
