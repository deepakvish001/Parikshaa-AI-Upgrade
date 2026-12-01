## Problem

**You get a 5-digit number `n` (10000 ≤ n ≤ 99999). Print the sum of its 5 digits. Then print the number with its digits in reverse order, as exactly 5 characters, keeping any zeros at the front.**

```text
Input:  12000
Output: 3
        00021
```

This is a revision of 3 skills: taking digits out with `/` and `%`, building a number back from digits, and printing a number with zero padding. The last one is the catch: the number 21 and the text `00021` are not the same output.

## Understand The Problem

**Input.** One line with one 5-digit number `n`. It never starts with 0. The starter has already read it into an `int`.

- Can `n` end in zeros? **Yes**, like 12000 or 90000. Then its reverse starts with zeros.
- Can `n` be 99999? **Yes**. The reverse is 99999 and the sum is 45, the largest.
- Is `int` big enough? **Yes.** Every value here is below 100000.

**Output.** 2 lines. Line 1: the digit sum, a plain number. Line 2: the reversed number, always 5 characters, like `00021` or `71835`.

**Process.** Take out the 5 digits, add them, build the reverse, and print it with width 5 and zero fill.

> **Note:** For a 5-digit number, `n / 10000` is the first digit, `n / 1000 % 10` the second, `n / 100 % 10` the third, `n / 10 % 10` the fourth and `n % 10` the last. Each `/` drops digits from the right, and each `% 10` keeps only the last one left.

## Coming Up With The Solution

Let us take some serial numbers apart by hand.

**Example 1:** `12000` → `3` and `00021`

Why this example? It is the first sample. The digits are 1, 2, 0, 0, 0, so the sum is 3. The reverse is 0, 0, 0, 2, 1. As a number that is just 21, but the stamp must show all 5 places: `00021`.

**Example 2:** `53817` → `24` and `71835`

Why this example? It is the second sample, with no zeros. 5 + 3 + 8 + 1 + 7 = 24. The reverse is 71835. Here even a program that forgets the padding is right, which is why we need Example 1 too.

**Example 3:** `10000` → `1` and `00001`

Why this example? It is the smallest input. Four zeros at the end become four zeros at the front. A program that skips the first digit in the sum prints 0 here instead of 1.

**Example 4:** `90909` → `27` and `90909`

Why this example? The number reads the same both ways. It is a quick check that the digit order is really reversed and not just copied, because a copy would also pass it. Pair it with `53817` to be sure.

**Observations.**

- Taking out a digit is always "drop the digits to the right with `/`, then keep the last one with `% 10`".
- Building the reverse is the opposite: the last digit goes to the 10000 place, the fourth to the 1000 place, and so on.
- A number never stores zeros at its front. The value 00021 is just 21. The 5 characters only come back when you print with a width of 5 and a fill of `0`.

> **Note:** The zero-padded print is `%05d` in C and Java `printf`, `setw(5) << setfill('0')` in C++, `f"{x:05d}"` in Python and `String(x).padStart(5, "0")` in JavaScript. In C++, `setfill` stays on for later prints, so print the plain sum first.

### Brute force

Do not use maths at all. Treat the input as text. Add the digit characters one by one, and reverse the text:

```text
text ← the input line as text
total ← 0
FOR each character ch in text: total ← total + digit of ch
PRINT total
PRINT text reversed
```

The text keeps every zero, so no padding is needed. It uses a loop, which comes later, so it is only a checker.

### Optimal

```text
READ n
a ← n / 10000;      b ← n / 1000 % 10;   c ← n / 100 % 10
d ← n / 10 % 10;    e ← n % 10
PRINT a + b + c + d + e
rev ← e × 10000 + d × 1000 + c × 100 + b × 10 + a
PRINT rev with width 5, filled with 0
```

For `12000`: a = 1, b = 2, c = d = e = 0. The sum is 3. rev = 0 + 0 + 0 + 20 + 1 = 21, printed as `00021`.

**A wrong turn.** Printing `rev` with a plain print. For `53817` it looks fine, but `12000` prints `21`. The stamp would print only 2 digits.

**Another wrong turn.** Writing the sum as `b + c + d + e` because the first digit "came out differently". For `12000` that prints 2, not 3. Write the 5 digit lines one below the other so none is missed.

## Writing The Solution

Check these before you submit:

- Do I have exactly 5 digits, `a` to `e`, each with the right `/` and `%`?
- Does my sum use all 5 of them?
- Is the reverse built with the last digit in the 10000 place?
- Do I print the reverse with width 5 and zero fill?
- Does `12000` print `3` and then `00021`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `12000`.

[[visual:reverse-padded-dry-run]]

| Step | n | a b c d e | total | rev |
|---|---|---|---|---|
| read | 12000 | – | – | – |
| split | 12000 | 1 2 0 0 0 | – | – |
| sum | 12000 | 1 2 0 0 0 | 3 | – |
| build | 12000 | 1 2 0 0 0 | 3 | 21 |

Then `3` is printed, and `21` is printed as `00021`. The value is 21; only the print gives it back its 5 places.

**What is the time complexity?** O(1). There are always 5 digits, so the work never grows. The brute force is also O(1), since its loop always runs 5 times.

**What is the space complexity?** O(1): a handful of `int` boxes.

**Interesting observations.**

- The reverse of a 5-digit number can be any number from 1 to 99999. It is a value, so it can lose its front zeros. The original `n` cannot, because it never starts with 0.
- The digit sum of the reverse is the same as the digit sum of `n`. That is a free self-check.
- In the problem `four-digit-sum-and-reverse` the reverse was printed as a plain number. Here the output rule asks for 5 characters, and the rule decides the print.

**Common mistakes.**

- Printing the reverse without padding, which drops front zeros.
- Leaving a digit out of the sum.
- Using `n / 10000 % 10` for the first digit is fine, but `n % 10000` is the **last 4** digits, not a digit.
- In C++, setting `setfill('0')` and `setw` before the sum. `setw` only lasts for one print, but `setfill` stays.

> **Note:** For any output with a fixed width, test an input whose answer is short, like `10000`. It shows the padding at once.

**Related problems.** `distance-time-minutes` is another revision of whole-number `/`, with rounding. `simple-interest-total` revises big products and the order of `*` and `/`.

**Interview follow-up.** How would you reverse a number of any length, say up to 18 digits? Repeat "take `n % 10`, add it to `rev × 10`, then `n / 10`" until `n` is 0. That needs a loop, from the next module. To keep front zeros, also count the digits and print with that width.

**Take digits out with `/` and `%`, put them back in the other order, and let a width-5 zero-filled print bring back the front zeros.**
