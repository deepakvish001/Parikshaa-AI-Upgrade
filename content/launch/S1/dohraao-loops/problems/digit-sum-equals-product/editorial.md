## Problem

**A number is balanced when the sum of its digits equals the product of its digits. Count the balanced numbers from 1 to `n` (1 ≤ n ≤ 10^6). Every 1-digit number is balanced, and a 0 digit makes the product 0.**

```text
Input:  30
Output: 10
```

Two old friends from the digit chapter meet here: the digit sum and the digit product. We run them both in one inner loop, for every number from 1 to `n`. So it is a digit `while` loop inside a counting `for` loop. The traps are in the starting values and in the digit 0.

## Understand The Problem

**Input.** One whole number `n`, already read in the starter.

- Is 1 balanced? **Yes.** Its sum is 1 and its product is 1. The same holds for every number from 1 to 9.
- What does a 0 digit do? It adds nothing to the sum, but it makes the product 0. Since every number from 1 up has a sum of at least 1, a number with a 0 digit is never balanced.
- Is `n` itself included? **Yes.** "From 1 to `n`" means both ends.
- How big can the product get? A number up to 10^6 has at most 7 digits. 10^6 itself has a 0, so the largest product is 9^6 = 531441. An `int` is enough.

**Output.** One whole number: the count.

> **Note:** A sum starts at 0, because 0 is the number that changes nothing when you add it. A product starts at 1, because 1 is the number that changes nothing when you multiply by it. Starting a product at 0 is the most common slip here.

## Coming Up With The Solution

Ketaki would go through the numbers one by one. For each number she writes its digits, adds them, multiplies them, and makes a tick when the 2 results are equal. At the end she counts the ticks. That is our plan: an outer loop over `x`, and inside it one walk over the digits of `x` that builds both the sum and the product at the same time.

**Example 1:** `n = 30` → `10`

Why this example? It is the first sample. The numbers 1 to 9 give 9, and 22 is the only balanced number from 10 to 30. The numbers 10, 20 and 30 have a product of 0. If a program skips 0 digits, it treats them as balanced and prints 13.

**Example 2:** `n = 250` → `14`

Why this example? It is the second sample. It adds the first 3-digit balanced numbers: 123, 132, 213 and 231, where the sum and the product are both 6. 312 and 321 are balanced too, but they are past 250, so the count is 9 + 1 + 4 = 14.

**Example 3:** `n = 1` → `1`

Why this example? It is the smallest input. The outer loop runs once, and 1 is balanced. A loop that stops at `n - 1` never runs and prints 0.

**Example 4:** `n = 22` → `10`

Why this example? `n` itself is the answer's last number. It catches a loop that stops one step early, which would print 9.

| x | digits | sum | product | balanced? |
|---|---|---|---|---|
| 7 | 7 | 7 | 7 | yes |
| 20 | 2, 0 | 2 | 0 | no |
| 22 | 2, 2 | 4 | 4 | yes |
| 24 | 2, 4 | 6 | 8 | no |
| 123 | 1, 2, 3 | 6 | 6 | yes |

**Observations.**

- Balanced numbers are rare: there are only 98 of them up to 10^6.
- If a number is balanced, so is every number made of the same digits in another order, since sum and product do not care about order. 1124 has 12 such numbers.
- The digits are read from the right with `% 10`, but the order does not matter for a sum or a product.

### Brute force

Write each number as text. Turn each character into a digit. Add the digits with the language's `sum`, and multiply them in a small loop.

```text
count ← 0
FOR x FROM 1 TO n:
    digits ← the characters of x as text, each turned into a number
    product ← 1
    FOR each d in digits: product ← product × d
    IF sum(digits) = product: count ← count + 1
PRINT count
```

It is correct, but it uses text and lists, which come later in the course. It is also slower, since it makes a new list for every number.

### Optimal

```text
count ← 0
FOR x FROM 1 TO n:
    m ← x
    s ← 0
    p ← 1
    WHILE m > 0:
        d ← m % 10
        s ← s + d
        p ← p × d
        m ← m / 10
    IF s = p: count ← count + 1
PRINT count
```

**A wrong turn: `p = 0` at the start.** It looks like the sum's `s = 0`, so it is easy to copy. But 0 times any digit is 0, so the product never moves. The sum is at least 1, so no number is ever counted, and every input prints 0.

**Another wrong turn: "skip the zeros".** Some learners remember that a 0 in a product "kills" it and write `if (d != 0) p *= d;`. That treats every 0 as a factor of 1. Then 10 has a sum of 1 and a product of 1, and it is wrongly counted. The problem says a 0 digit counts like any other digit.

> **Note:** Before you change a rule in the statement, such as how a 0 digit counts, read the statement again. The tests follow the statement, not what looks natural to you.

## Writing The Solution

Check these before you submit:

- Does the outer loop run from 1 to `n`, with `n` included?
- Are `m = x`, `s = 0` and `p = 1` all inside the outer loop?
- Is every digit multiplied into `p`, the 0 too?
- Does the inner loop work on the copy `m`, not on `x`?
- In JavaScript, do you drop the decimal part with `Math.floor(m / 10)`?
- Do the samples print `10` and `14`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:balanced-dry-run]]

| x | s | p | count after |
|---|---|---|---|
| 1 to 9 | x | x | 9 |
| 10 | 1 | 0 | 9 |
| 21 | 3 | 2 | 9 |
| 22 | 4 | 4 | 10 |
| 30 | 3 | 0 | 10 |

**What is the time complexity?** O(n × D), where D is the number of digits, at most 7. For `n = 10^6` that is about 6 × 10^6 digit steps. That is fine in C, C++ and Java, and about 1 second even in Python. The space is O(1): `m`, `s`, `p`, `d` and `count`.

**Interesting observations.**

- Once a 0 digit is met, `p` stays 0. You could `break` out of the inner loop early. The answer is the same, and it saves a little time.
- After the 9 numbers with 1 digit, the next balanced numbers are 22, then 123, then 1124. Each new length needs more 1s, because a 1 adds to the sum but does not change the product.
- 98 numbers up to 10^6 are balanced, so the answer is always small, but the loop must still look at every number.

**Common mistakes.**

- Starting the product at 0.
- Skipping 0 digits in the product.
- Setting `s` and `p` once, above the outer loop.
- Stopping the outer loop at `n - 1`.
- Using `m / 10` in JavaScript without `Math.floor`. It gives decimals like 2.2, so the digits come out wrong.

> **Note:** When you combine 2 running values in one loop, like a sum and a product, check the start value of each one on its own. They are often different.

**Related problems.** `product-of-digits` is the digit product of one number. `sum-of-digits-big` is the digit sum, with a big number. `armstrong-number-check` also compares a digit formula with the number itself.

**Interview follow-up.** What if `n` were up to 10^18? Checking every number is far too slow. But a balanced number with many digits is mostly 1s, and the order of digits does not matter. So you could build the possible digit groups and count their orders instead. That needs counting tools you will meet later.

**Sum starts at 0, product starts at 1, both inside the outer loop; every digit goes into both, the 0 included; and `n` itself is checked.**
