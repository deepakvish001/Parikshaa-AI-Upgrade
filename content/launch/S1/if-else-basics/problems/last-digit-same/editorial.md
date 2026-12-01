## Problem

**You get 2 whole numbers `a` and `b` (each from -10^9 to 10^9). Print `SAME` if their last digits are equal, ignoring the sign, else print `DIFFERENT`.**

```text
Input:  -472 1302
Output: SAME
```

The `if` here is simple: one comparison of 2 digits. The trap is the step before it. Getting the last digit of a **negative** number is not as easy as it looks, and the 3 languages you know do not even agree on what `-472 % 10` is.

## Understand The Problem

**Input.** One line with 2 whole numbers, `a` and `b`. The starter has already read them into `int` variables.

- Can a number be negative? **Yes.** A loss is written with a minus sign, like -472.
- Does the sign change the last digit? **No.** The last digit of -472 is 2, just like 472.
- Can a number be 0? **Yes.** The last digit of 0 is 0.
- Is `int` enough? **Yes.** The numbers stay between -10^9 and 10^9, and `abs` of -10^9 is 10^9, which fits.

**Output.** One word: `SAME` or `DIFFERENT`, in capital letters.

**Process.** Remove the sign of each number. Take the last digit of each. Compare the 2 digits.

> **Note:** In C, C++, Java and JavaScript, the leftover of `%` takes the sign of the left number: `-472 % 10` is -2. In Python, it takes the sign of the right number: `-472 % 10` is 8. Neither one is the digit 2. `abs` first makes all of them agree.

## Coming Up With The Solution

Let us try some pairs by hand.

**Example 1:** `-472 1302` → `SAME`

Why this example? It is the first sample. Without signs we have 472 and 1302. Both end in 2. This sample already breaks the plain `a % 10` idea: in C++ that gives -2 and 2.

**Example 2:** `58 -17` → `DIFFERENT`

Why this example? It is the second sample. The digits are 8 and 7. Here the sign does not change the answer, but our code must still handle -17 without crashing or mixing up the digit.

**Example 3:** `-13 3` → `SAME`

Why this example? The smallest picture of the trap. A person sees "13 and 3, both end in 3". C++ `% 10` sees -3 and 3. Python `% 10` sees 7 and 3. Only `abs(x) % 10` sees 3 and 3.

**Example 4:** `13 23` → `SAME`

Why this example? The 2 numbers are different, but the last digits match. A program that compares the whole numbers, `a == b`, prints `DIFFERENT` here. We compare digits, not numbers.

**Observations.**

- The last digit of `x` is `abs(x) % 10`, for every `x`, positive, negative or 0.
- Once both digits are ready, the decision is one condition: `da == db`.
- `abs` is from the casting and math chapter; `%` is from the arithmetic chapter. The `if` is the only new part.

### Brute force

Write each number as text, without its sign, and look at the last character:

```text
READ a, b
ta ← text of abs(a)
tb ← text of abs(b)
IF last character of ta == last character of tb:
    PRINT "SAME"
ELSE:
    PRINT "DIFFERENT"
```

This is how a person does it: look at the end of the written number. It is correct. It is a bit slower, because it builds text with up to 10 characters, and it needs string tools you meet properly later. The maths way is shorter.

### Optimal

```text
READ a, b
da ← abs(a) % 10
db ← abs(b) % 10
IF da == db:
    answer ← "SAME"
ELSE:
    answer ← "DIFFERENT"
PRINT answer
```

On the first sample: `abs(-472)` is 472, and 472 % 10 = 2. `abs(1302)` is 1302, and 1302 % 10 = 2. The condition `2 == 2` is true, so the answer is `SAME`. On the second sample: 8 and 7, the condition is false, and the `else` block gives `DIFFERENT`.

**A wrong turn: no `abs`.** `if (a % 10 == b % 10)`. It works when both numbers are positive, and it even works when both are negative, because both leftovers get a minus sign. It fails when the signs differ: `-472 1302` compares -2 with 2.

**The same wrong turn in Python.** `a % 10` in Python never gives a negative number, so it looks safe. But `-472 % 10` is 8, because Python rounds the division down to -48, and -472 - (-48 × 10) = 8. So `-472 1302` gives 8 and 2. And `-3 7` gives 7 and 7, which says `SAME` when the true digits are 3 and 7.

> **Note:** When a number can be negative, ask: "what does `%` do with a minus sign in my language?" If you are not sure, use `abs` first. `abs(x) % 10` gives the same digit in every language.

**Another wrong turn.** Comparing whole numbers, `a == b`. It reads the question too fast. "Same" in the statement is about the last digit only.

## Writing The Solution

Check these before you submit:

- Do I use `abs(x) % 10` for both numbers (`Math.abs` in Java and JavaScript)?
- In C, did I include `stdlib.h` for `abs`? In C++, `cstdlib`?
- Do I compare the 2 digits with `==`?
- Are the words `SAME` and `DIFFERENT` spelt in capitals?
- Did I test a pair with different signs, like `-13 3`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `-472 1302`.

[[visual:last-digit-dry-run]]

| Step | a | b | da | db | answer |
|---|---|---|---|---|---|
| read | -472 | 1302 | – | – | – |
| da | -472 | 1302 | 2 | – | – |
| db | -472 | 1302 | 2 | 2 | – |
| check | -472 | 1302 | 2 | 2 | SAME |

Then `SAME` is printed.

**What is the time complexity?** O(1). 2 calls to `abs`, 2 uses of `%`, one comparison and one print. The brute force is O(digits), at most 10 characters per number.

**What is the space complexity?** O(1) for the optimal: 4 small numbers. The brute force keeps 2 short strings.

**Interesting observations.**

- `x` and `-x` always have the same last digit. That is exactly what `abs` says.
- The answer only depends on the 2 digits, so there are just 10 × 10 = 100 kinds of input. Only 10 of them are `SAME`.
- If 2 numbers have the same last digit, their difference ends in 0, when both have the same sign. With different signs, look at their sum instead: -472 + 1302 = 830.

**Common mistakes.**

- `a % 10` without `abs`, in any language.
- `abs(a % 10)`: correct in C++ and Java, but wrong in Python, where `-472 % 10` is already 8.
- Comparing `a` and `b` themselves.
- Forgetting the header for `abs` in C.

> **Note:** For number puzzles with signs, always keep 3 tests: both positive, both negative, and one of each. A sign bug usually hides in the mixed case.

**Related problems.** `water-level-alert` also prints a gap that must never be negative. `atm-withdraw-check` uses one condition on big numbers, where the type matters as much as the `if`.

**Interview follow-up.** How would you check if the **first** digits match? You cannot take `% 10` for that. You would divide by 10 again and again until one digit is left, which needs a loop. That comes in the loops chapters.

**For the last digit of any whole number, remove the sign first: `abs(x) % 10`.**
