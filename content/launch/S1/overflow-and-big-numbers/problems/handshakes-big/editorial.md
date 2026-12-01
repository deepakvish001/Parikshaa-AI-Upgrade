## Problem

**There are `n` people, up to 2·10^9, and every 2 of them shake hands exactly once. Print the number of handshakes, `n × (n − 1) / 2`. The product `n × (n − 1)` reaches about 4·10^18, so it needs a 64-bit box, and the division by 2 must come last.**

```text
Input:  4
Output: 6
```

`n` itself fits in an `int`. The answer and the step before it do not. And the most natural "safe" rewrite, halving first, is wrong for half of all inputs.

## Understand The Problem

Make the words exact first. A handshake is between 2 different people. The pair "Asha and Bilal" is the same handshake as "Bilal and Asha", so it is counted once. Nobody shakes their own hand. Every possible pair shakes hands, and only once.

**Input.** One line with one whole number `n`. The starter has already read it into `long long` (C, C++), `long` (Java) or `BigInt` (JavaScript).

- The smallest group is n = 1: one person alone, so 0 handshakes. The answer can be 0.
- The largest group is n = 2·10^9 = 2000000000. That still fits in `int`, whose limit is 2147483647.

**Output.** One line with one whole number: the count of handshakes.

**Process.** The statement gives the formula `n × (n − 1) / 2`. We will check that it is right, size its steps, and choose the order of the steps.

Size the numbers before you write code. For n = 2·10^9:

- `n − 1` is 1999999999.
- `n × (n − 1)` is 3999999998000000000, about 4·10^18.
- The answer is half of that: 1999999999000000000, about 2·10^18.

Now compare with the limits:

- `int`: up to about 2.1·10^9. The product is about 2 billion times too big.
- JavaScript `Number`: exact up to 2^53 − 1, about 9·10^15. Still far too small.
- `long long` / `long`: up to about 9.2·10^18. The product fits, with about 2 times room to spare.

> **Note:** The margin is small. 4·10^18 is less than half of the 64-bit limit. If `n` could be 4·10^9 instead, the product would be 1.6·10^19 and even `long long` would overflow. Always do this size check, even when you already chose 64 bits.

What about `double`, which can hold numbers as large as 10^308? It holds them only roughly. A `double` keeps about 15 to 16 correct digits, and our answer has up to 19 digits. So `n * (n - 1) / 2.0` would print a number with the right size but the wrong last digits, often in a form like `2e+18`. For counting, where every unit matters, a 64-bit whole-number type is the right tool, not a decimal type.

## Coming Up With The Solution

Let us find the formula ourselves, from small groups.

**Example 1:** n = 1 → 0

Why this example? It is the smallest group. One person has nobody to greet. A formula that gives 1 here, like `n × n / 2` rounded up, is wrong.

**Example 2:** n = 3 → 3

Why this example? It is the smallest odd group with handshakes. Call them A, B, C. The pairs are A–B, A–C and B–C: 3 handshakes. It will catch the "halve first" mistake: `3 / 2 * 2` is 1 × 2 = 2.

**Example 3:** n = 4 → 6

Why this example? It is the first sample. With A, B, C, D the pairs are A–B, A–C, A–D, B–C, B–D, C–D: 6. Listing them in this order, "A with everyone after A, then B with everyone after B", is a good way not to miss or repeat a pair.

**Example 4:** n = 65536 → 2147450880

Why this example? The answer 2147450880 fits in `int`, just under 2147483647. But the product 65536 × 65535 = 4294901760 does not. A program that thinks "the answer fits, so `int` is fine" breaks here, because the step before the answer is too big.

Here is the table for small groups:

| n | handshakes | n × (n − 1) |
|---|---|---|
| 1 | 0 | 0 |
| 2 | 1 | 2 |
| 3 | 3 | 6 |
| 4 | 6 | 12 |
| 5 | 10 | 20 |

The last column is always exactly 2 times the middle column. Why? There are 2 good ways to see it.

**Way 1: count the hand-ends.** Every person shakes hands with all the other `n − 1` people. So if each person counts their own handshakes, the counts add up to `n × (n − 1)`. But every handshake involves 2 people, so it was counted twice, once by each of them. Divide by 2, and each handshake is counted once: `n × (n − 1) / 2`.

**Way 2: let people walk in.** Imagine the hall is empty and people enter one at a time. The 1st person shakes 0 hands, because nobody is there. The 2nd shakes 1 hand. The 3rd shakes 2. The last, the n-th, shakes `n − 1`. Nobody is counted twice, because each handshake happens when the second of the 2 people walks in. So the total is

```text
0 + 1 + 2 + ... + (n − 1)
```

To add this quickly, write the sum forwards and backwards and add them in pairs: 0 + (n − 1), 1 + (n − 2), and so on. Every pair adds to `n − 1`, and there are `n` numbers, so 2 copies of the sum make `n × (n − 1)`. One copy is `n × (n − 1) / 2`. Both ways give the same formula, which is good evidence that it is right.

> **Note:** When you can count the same thing in 2 different ways and both give the same formula, you can trust the formula. This "count twice" trick shows up again and again in counting problems.

**Observations.**

- The count grows like n² / 2. 10 times more people means about 100 times more handshakes.
- One of `n` and `n − 1` is always even, because they are next to each other. So `n × (n − 1)` is always even, and dividing it by 2 at the end never leaves a remainder.
- The answer for n is the answer for n − 1, plus `n − 1`: the new person greets everyone already there. From the table: 10 = 6 + 4.
- For n = 2 the formula gives 2 × 1 / 2 = 1, and for n = 1 it gives 1 × 0 / 2 = 0. So it works at the smallest sizes too, with no special case. Check this every time, because many formulas that look right break at n = 1.

### Brute force

The brute force is Way 2, done by the computer:

```text
total ← 0
FOR k FROM 1 TO n:
    total ← total + (k − 1)
PRINT total
```

It is easy to trust, because it copies the story. But it needs a loop, which comes later in the course, and it takes n steps. For n = 2·10^9 that is 2 billion steps, many seconds even in C++ and far too slow in Python. It is a good checker on groups up to about a million, and that is how we use it.

### Optimal

Use the formula, in a 64-bit box, with the division last:

```text
READ n                    (already in long long / long / BigInt)
pairs2 ← n × (n − 1)      (every handshake counted twice)
shakes ← pairs2 / 2       (exact: pairs2 is always even)
PRINT shakes
```

The order matters for 2 reasons. First, `*` and `/` have the same priority and run from left to right, so `n * (n - 1) / 2` makes the full product first and halves it after. Second, the brackets around `n - 1` are needed: `n * n - 1 / 2` would mean `n × n − 0`, because `1 / 2` is 0 in whole numbers.

Each step runs in the type of its 2 sides. Since `n` is `long long` / `long`, `n - 1` is too, the product is 64-bit, and the halving is 64-bit.

**A wrong turn: `int` everywhere.** "n fits in `int`, so I will use `int`." Then `n * (n - 1)` is worked out in `int`. It is still correct for n = 46341, where the product is 2147441940. It breaks at n = 46342, where the product is 2147534622, just past the limit. For the sample n = 100000 the product 9999900000 wraps, and the printed count is nonsense. Neither C++ nor Java gives any warning.

**Another wrong turn: cast too late.** `int n;` and then `long long shakes = n * (n - 1) / 2;`. The 64-bit box on the left does not help. The right side is computed first, in `int`, wraps, is halved, and only then is the broken value copied into the box.

**A third wrong turn: halve first.** "The product is too big, so I will halve `n` first: `n / 2 * (n - 1)`." For even n this is fine, because `n / 2` is exact. For odd n, `n / 2` drops a half. For n = 5 it gives 2 × 4 = 8 instead of 10. For n = 1999999999 it is off by about 10^9. Half of all possible inputs are odd, so this fails a lot of tests. The 4 in Example 3 and the 100000 in the second sample are both even, so the samples do not catch it.

**A fourth wrong turn, in JavaScript.** A plain `Number` holds 3999999998000000000 only roughly. Past 2^53 − 1, the gap between 2 numbers a `Number` can store is bigger than 1, so the last digits are rounded. Use `BigInt`, with literals like `1n` and `2n`.

> **Note:** If you ever must halve first to save room, halve the factor that is even. With `if`, which comes in a later chapter, that is: when n is even, `(n / 2) * (n − 1)`; otherwise, `n * ((n − 1) / 2)`. Both are exact, and the biggest value is the answer itself.

## Writing The Solution

The code is 2 lines of work. Check these before you submit:

- Is `n` a `long long` (C, C++) or `long` (Java), so that `n * (n - 1)` is 64-bit?
- In JavaScript, is `n` a `BigInt`, with `1n` and `2n` as constants?
- Are the brackets there: `n * (n - 1)`, not `n * n - 1`?
- Is `/ 2` the very last step?
- In C, do I print with `%lld`?
- In Python, did I use `//`, so the answer prints as `6`, not `6.0`?
- Did I test n = 1, n = 5, n = 46342, n = 65536 and n = 1999999999?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample n = 4.

[[visual:handshakes-dry-run]]

| Step | n | pairs2 | shakes | printed |
|---|---|---|---|---|
| read | 4 | – | – | – |
| product | 4 | 12 | – | – |
| halve | 4 | 12 | 6 | – |
| print | 4 | 12 | 6 | `6` |

The product row is where things go wrong. For n = 100000 it should show 9999900000. In an `int` box it would show 1409965408 instead, the value after wrapping. Then the halve row would show 704982704, a wrong answer that looks believable. That is the danger of overflow: the wrong number is not always negative.

A second trace compares the right order with halving first, for the odd n = 5:

| Version | first step | second step | answer |
|---|---|---|---|
| halve last | 5 × 4 = 20 | 20 / 2 = 10 | 10 |
| halve first | 5 / 2 = 2 | 2 × 4 = 8 | 8 |

**How to choose your own tests.** For a formula problem like this, pick tests from 4 places. The smallest inputs, n = 1 and n = 2, check the base of the formula. Small odd and even inputs, like 3, 4 and 5, check the rounding. The edges of each type, here 46341 and 46342 for the product and 65536 and 65537 for the answer, check the type. And the largest input, 2·10^9, checks that 64 bits are really enough. You can find the expected answers for the small ones by listing pairs, and for the big ones with Python, which never overflows.

**What is the time complexity?** O(1): one subtraction, one multiply and one division, whatever n is. The brute force is O(n).

**What is the space complexity?** O(1): 3 boxes.

**Interesting observations.**

- India has about 1.4·10^9 people. If all of them shook hands with each other once, that would be about 9.8·10^17 handshakes. At one handshake per second, it would take about 3.1·10^10 years.
- n = 46341 is the last group whose product fits in `int`, and n = 46342 is the first that breaks. For the answer itself, the last safe group is n = 65536. The 2 edges are different because the product is about 2 times the answer.
- The same formula counts many other things: matches in a league where every team plays every other once, lines joining n points, or pairs of students for a project.

**Common mistakes.**

- `int n`, or a 64-bit answer box with an `int` right side.
- Halving `n` first, which is wrong for odd n.
- Forgetting the brackets: `n * n - 1 / 2`.
- A plain `Number` in JavaScript, or mixing `BigInt` with plain numbers (a TypeError).
- `%d` instead of `%lld` in C.
- Thinking `n × n` is the answer, which counts each pair twice and also counts "shaking your own hand".

> **Note:** A wrong answer from overflow can look perfectly normal, like 704982704 for n = 100000. Never judge an answer by "does it look reasonable". Compare it with a size check: the answer for 100000 people must be about 100000² / 2 = 5·10^9.

**Related problems.** `chessboard-squares-big` uses a bigger cousin of this formula, `n × (n + 1) × (2n + 1) / 6`, with the same "divide last" rule. `gauss-sum-formula` adds 1 + 2 + ... + n, which is Way 2 shifted by one.

**Interview follow-up.** "What if n can be up to 10^10?" Then `n × (n − 1)` is about 10^20, which passes the 64-bit limit, while the answer, about 5·10^19, also does not fit in a signed 64-bit type. You would need a bigger type: `__int128` in GCC, `BigInt` in JavaScript, or Python's big integers. A second follow-up: "Each person shakes hands with everyone except their own family of 2." Then subtract the family handshakes: the formula gives the total, and you remove `n / 2` handshakes for the families. Counting the whole and subtracting the forbidden part is another common trick.

**Count each handshake twice to find `n × (n − 1)`, check that it fits in 64 bits, and divide by 2 only at the very end.**
