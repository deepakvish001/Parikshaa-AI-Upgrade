## Problem

**A whole number `n` is given. Print its digits from the last one to the first one, with 1 space between them. For `n` = 0, print `0`.**

```text
Input:  4072
Output: 2 7 0 4
```

You already know the two tools: `n % 10` gives the last digit, and `n / 10` removes it. A `while` loop repeats them until nothing is left, and the digits come out from the right end, which is exactly the order we need. The care goes into 3 small things: the number 0, the spaces between digits, and the size of `n`.

## Understand The Problem

**Input.** One whole number `n`, with 0 ≤ n ≤ 10^18. The starter has already read it into a `long long` (C, C++), a `long` (Java) or a `BigInt` (JavaScript).

- Can `n` be 0? **Yes.** 0 has one digit, so print `0`. Do not print an empty line.
- What about zeros inside or at the end, like 90100? They are real digits and must be printed. The last digit of 90100 is 0, so the output starts with `0`.
- How many digits at most? 10^18 has 19 digits. That is too big for an `int`.
- What goes between the digits? Exactly 1 space. The judge ignores a space at the very end of the line, but the spaces in the middle must be there.

**Output.** One line: the digits of `n` from last to first, separated by single spaces.

**Process.** Take the last digit, print it, remove it, and repeat while digits remain.

> **Note:** The loop is free to change `n`, because nothing else needs it here. In problems where you still need the number after the loop, copy it first.

## Coming Up With The Solution

Let us read Gopal's parcel numbers from the right, by hand. Cover the number with your finger from the left and read the last digit each time.

**Example 1:** `4072` → `2 7 0 4`

Why this example? It is the first sample. 4072 % 10 is 2, then 407 % 10 is 7, then 40 % 10 is 0, then 4 % 10 is 4. The 0 in the middle is a real digit and is printed.

**Example 2:** `90100` → `0 0 1 0 9`

Why this example? It is the second sample. The zeros at the end of the number become the first digits of the output. A program that skips zeros would print `1 9`, which is wrong.

**Example 3:** `0` → `0`

Why this example? This is the trap. If the program only prints inside a `while (n > 0)` loop, the loop runs zero times for 0, and the line is empty.

**Example 4:** `1000000000000000000` → `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1`

Why this example? It is the largest input, with 19 digits: 18 zeros and then a 1. It needs a 64-bit variable, and it checks that every zero is printed.

**Observations.**

- Every number has at least one digit, even 0. So the first digit can always be taken **before** the loop.
- After the first digit, the loop runs once for each digit that is left. For 4072 that is 3 more rounds.
- If the first digit is printed before the loop, every digit inside the loop gets a space **in front** of it. Then there is never a space at the start, and never a missing one.

### Brute force

Do not treat `n` as a number at all. Treat the input as text, and write its characters from the end to the start:

```text
word ← the input as text
PRINT the characters of word from the last to the first, joined by " "
```

This is a good checker, because it does not use `%` or `/` at all, so it cannot share their bugs. But it skips the idea this chapter teaches. Later problems, like adding or comparing digits, need the digits as numbers, and that is the job of `% 10` and `/ 10`.

### Optimal

```text
READ n
PRINT n % 10
n ← n / 10
WHILE n > 0:
    PRINT " ", n % 10
    n ← n / 10
PRINT newline
```

The first digit is handled before the loop, so `0` prints `0`. Each round of the loop takes one more digit from the right and prints it after a space.

**A wrong turn: everything inside the loop.** The shape from the lesson is:

```text
WHILE n > 0:
    PRINT n % 10, " "
    n ← n / 10
```

For 4072 this prints `2 7 0 4 `, which the judge accepts, because the last space is ignored. But for 0 the condition is false before the first round, so nothing is printed at all. One extra line before the loop fixes it: handle the first digit outside.

**Another wrong turn: no spaces.** If you print `n % 10` with nothing in between, 4072 comes out as `2704`. That is a new number, not a list of digits, and the judge rejects it.

> **Note:** For "items with a separator between them", print the first item alone, then print "separator + item" for each of the rest. This pattern works for spaces, commas and arrows alike.

## Writing The Solution

Check these before you submit:

- Is `n` a `long long` (C, C++), a `long` (Java) or a `BigInt` (JavaScript)?
- Is the last digit printed before the loop, so 0 gives `0`?
- Does the loop run `while (n > 0)` and divide by 10 every round?
- Is there exactly 1 space before each digit inside the loop?
- Do the zeros inside and at the end of the number get printed?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `4072`.

[[visual:digits-dry-run]]

| Round | n | digit | line so far | what happens |
|---|---|---|---|---|
| before | 4072 | 2 | `2` | the last digit is taken before the loop |
| 1 | 407 | 7 | `2 7` | 407 > 0: space and 7 |
| 2 | 40 | 0 | `2 7 0` | 40 > 0: space and 0 |
| 3 | 4 | 4 | `2 7 0 4` | 4 > 0: space and 4 |
| stop | 0 | – | `2 7 0 4` | 0 > 0 is false; print the line |

4 digits came out: 1 before the loop and 3 inside it.

**What is the time complexity?** O(d), where d is the number of digits of `n`: at most 19 rounds. In terms of `n` this is O(log n), because each round divides `n` by 10. The space is O(1) if you print each digit at once; building the line as a string takes O(d).

**Interesting observations.**

- The same loop, with `+=` instead of printing, gives the digit sum. With a counter, it gives the number of digits. With `r = r * 10 + digit`, it builds the reversed number.
- Reading the digits in the normal order, first to last, is harder: the loop gets the last digit first. Doing it needs a place to store the digits, which comes later with arrays, or a different trick with powers of 10.
- The brute force works on text and the optimal works on numbers. Both are useful, and it is good to know when each one fits.

**Common mistakes.**

- Printing only inside the loop, so 0 gives an empty line.
- Forgetting the spaces, so the digits run together.
- Reading `n` into an `int`, so 19-digit numbers give wrong digits.
- Using `while (n >= 0)`, which never ends, because 0 / 10 is still 0.
- Dividing before taking the digit, which loses the last digit.

> **Note:** `while (n >= 0)` is an infinite loop for digit problems. Once `n` reaches 0, `n / 10` keeps it at 0 forever.

**Related problems.** `savings-target-days` is another loop whose rounds are decided by the data. `factorial-mod-prime` is a long loop where an accumulator must be kept small in every round.

**Interview follow-up.** How would you print the digits with a comma instead of a space, like `2,7,0,4`? The same pattern: print the first digit alone, then a comma and a digit for each of the rest. And for the sum of the digits, replace the printing with `sum += n % 10`.

**Take the first digit before the loop, put the space in front of every later digit, and keep `n` in 64 bits.**
