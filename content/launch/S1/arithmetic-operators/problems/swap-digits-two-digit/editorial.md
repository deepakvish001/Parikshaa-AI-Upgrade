## Problem

**A route number `n` has exactly 2 digits. Print the number you get when its 2 digits change places. The answer is a whole number, so `40` becomes `4`, not `04`.**

```text
Input:  47
Output: 74
```

This is the first time we take a number apart and build a new one from its pieces. The 2 tools are the pair from the lesson: `/` and `%`.

## Understand The Problem

**Input.** One whole number `n`, from 10 to 99. The starter has already read it into an `int`.

- Does `n` always have 2 digits? **Yes.** It never goes below 10 or above 99. So there is always a tens digit (1 to 9) and a ones digit (0 to 9).
- Can the ones digit be 0? **Yes**, for 10, 20, ..., 90. Those are the tricky cases, because after the swap the 0 is in front.
- Is overflow a risk? No. The answer is at most 99.

**Output.** One whole number, printed the normal way. A number never starts with 0, so the swap of `40` is printed as `4`.

**Process.** Split `n` into its 2 digits, then put them back in the other order.

> **Note:** "The digits of `n`" are not stored anywhere. An `int` holds only a value. We get the digits out with arithmetic: `n / 10` drops the last digit, and `n % 10` keeps only the last digit.

Think about what a 2-digit number really is. 47 means 4 tens and 7 ones: 47 = 4 × 10 + 7. That is the lesson rule a = b × (a / b) + (a % b) with b = 10. So the tens digit is `n / 10` and the ones digit is `n % 10`.

## Coming Up With The Solution

Let us try a few numbers by hand.

**Example 1:** `47` → `74`

Why this example? It is the first sample, and a plain case. 47 / 10 = 4 and 47 % 10 = 7. The swapped number has 7 tens and 4 ones: 7 × 10 + 4 = 74.

**Example 2:** `40` → `4`

Why this example? It is the second sample, and the reason this problem is not trivial. 40 / 10 = 4 and 40 % 10 = 0. The swapped number is 0 × 10 + 4 = 4. If you print the 2 digits one after the other, you get `04`, and that is a Wrong Answer.

**Example 3:** `55` → `55`

Why this example? When both digits are the same, the swap changes nothing. A wrong program that prints `n` unchanged would pass this test, so this one test alone proves nothing. Good test sets have both kinds of case.

**Example 4:** `19` → `91`

Why this example? The answer is far from `n`: the small digit and the big digit change places. This catches a program that adds the wrong piece, like `n % 10 * 10 + n` (which gives 109 here).

**Observations.**

- Every 2-digit number is `tens × 10 + ones`. Swapping just means `ones × 10 + tens`.
- When the ones digit is 0, the answer has only 1 digit: 10 → 1, 20 → 2, 90 → 9.
- The smallest answer is 1 (from 10) and the largest is 99 (from 99).

### Brute force

Treat the number as text, the way you would on paper. Write the 2 characters in the other order, then read the text back as a number:

```text
READ n as text, for example "40"
reversed ← second character + first character   ("04")
PRINT reversed as a number                      (4)
```

Turning `"04"` into a number removes the 0 in front. This is a fine checker, and Python makes it short. But it needs text tools that you have not met yet, and it does not teach the digit trick that later chapters use again and again.

### Optimal

Split with `/` and `%`, then build:

```text
READ n
tens ← n / 10
ones ← n % 10
PRINT ones × 10 + tens
```

Because we build a **number**, the 0 in front never appears. 0 × 10 + 4 is simply 4.

**A wrong turn.** "I will print the ones digit, then the tens digit." In C that is `printf("%d%d", n % 10, n / 10);`. For 47 it prints `74`, and it looks perfect. For 40 it prints `04`. The judge compares text, and `04` is not `4`.

**Another wrong turn.** Mixing up which operator gives which digit: `tens = n % 10` and `ones = n / 10`. Then `ones * 10 + tens` rebuilds the original number, and the program prints 47 for 47. Remember: `%` keeps the **last** digit, `/` keeps the **front**.

> **Note:** Precedence helps here. `n % 10 * 10 + n / 10` needs no brackets. `%`, `*` and `/` all come before `+`, so `n % 10 * 10` (left to right) and `n / 10` are worked out first, and the `+` comes last. Still, separate variables `tens` and `ones` make the code easier to read and check.

## Writing The Solution

The work is 3 short lines. Check these before you submit:

- Is `tens` equal to `n / 10` and `ones` equal to `n % 10`, not the other way round?
- Do I print `ones * 10 + tens` as one number, not 2 digits side by side?
- Did I test `40`, where the answer is `4`?
- In JavaScript, did I use `Math.floor(n / 10)`? JS `/` keeps the fraction, so 47 / 10 is 4.7 there.
- Do I print only the number, with no label?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `47`.

[[visual:route-swap-dry-run]]

| Step | n | tens | ones | swapped | printed |
|---|---|---|---|---|---|
| read | 47 | – | – | – | – |
| tens | 47 | 4 | – | – | – |
| ones | 47 | 4 | 7 | – | – |
| build | 47 | 4 | 7 | 74 | – |
| print | 47 | 4 | 7 | 74 | `74` |

Now do the same on paper for `40`. tens = 4, ones = 0, swapped = 0 × 10 + 4 = 4. Only the last 2 cells differ from a "digits as text" program, and that is the whole bug.

**What is the time complexity?** O(1). One division, one remainder, one multiplication and one addition.

**What is the space complexity?** O(1): 4 small `int` boxes.

**Interesting observations.**

- `n` and its swap always differ by a multiple of 9. For 47 and 74 the difference is 27 = 3 × 9. This is because (10a + b) − (10b + a) = 9 × (a − b).
- Swapping twice gives back `n`, except when the ones digit was 0: 40 → 4, and 4 is no longer a 2-digit number.
- The same `/ 10` and `% 10` steps, used again and again, will take apart numbers of any length.

**Common mistakes.**

- Printing the digits side by side, which shows `04`.
- Mixing up `/` and `%`.
- Forgetting the `/ 10` on the tens part: `n % 10 * 10 + n`.
- In JavaScript, using `n / 10` without `Math.floor`.

> **Note:** Every time a problem says "print as a number", test the case where a 0 ends up in front. That is where text-style answers break.

**Related problems.** `reverse-three-digit` reverses a 3-digit number, so it needs the middle digit `n / 10 % 10` too. `four-digit-sum-and-reverse` goes to 4 digits and also adds the digits.

**Interview follow-up.** What if `n` could be 1 to 99, so a 1-digit number like 7 is allowed? With our code, tens = 0 and ones = 7, so the answer is 70. Is that what the story wants? Asking "what happens on the smallest input?" before coding is a habit interviewers look for.

**Take a number apart with `/ 10` and `% 10`, and build the new one with `* 10 +`, so a 0 in front disappears by itself.**
