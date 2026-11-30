## Problem

**Read a whole number `n` from 1 to 100000. Print every even number from 2 to `n`, in order, on one line, with 1 space between two numbers. If there is no even number (when `n` = 1), print an empty line.**

```text
Input:  10
Output: 2 4 6 8 10
```

This problem adds two new ideas to the counting loop. First, the counter does not have to grow by 1: it can jump by 2 and land only on even numbers. Second, many numbers go on **one** line, so you must place the spaces with care: between two numbers, but not before the first one.

## Understand The Problem

**Input.** One whole number `n`, the last house number in Sukhram's lane. The starter has already read it into an `int` called `n`.

- Can `n` be 1? **Yes.** There is no even number from 2 to 1, so the output is an empty line.
- Can `n` be odd, like 7? **Yes.** Then the last even number is 6, one less than `n`.
- Can `n` be even, like 10? **Yes.** Then `n` itself is printed last.
- Can `n` be 100000? **Yes.** Then 50000 numbers go on one line.

**Output.** One line. It holds the even numbers 2, 4, 6, … that are at most `n`, separated by single spaces.

**Process.** Start a counter at 2. While it is at most `n`, print it (with a space before it, unless it is the first), and add 2. At the end, print a newline.

> **Note:** "Up to `n`" includes `n`. For `n` = 10 the line ends with 10. So the condition is `i <= n`, not `i < n`.

## Coming Up With The Solution

Let us walk down the lane with Sukhram and read the house numbers on the left side.

**Example 1:** `10` → `2 4 6 8 10`

Why this example? It is the first sample. `n` is even, so `n` itself is the last number. It shows the step of 2 and the spaces between numbers.

**Example 2:** `7` → `2 4 6`

Why this example? It is the second sample. `n` is odd. After 6 the counter jumps to 8, and `8 <= 7` is false, so the loop stops. The counter never lands on 7, and that is fine.

**Example 3:** `1` → an empty line

Why this example? It is the smallest input. The counter starts at 2, and `2 <= 1` is already false. The loop runs 0 rounds, and only the final newline is printed.

**Example 4:** `2` → `2`

Why this example? It has exactly 1 number. There must be no space at all on the line, neither before nor after the 2.

**Observations.**

- Even numbers are 2 apart. Starting at 2 and adding 2 visits all of them and nothing else.
- The first number is always 2. So "is this the first number?" is the same question as "is `i` equal to 2?". A space goes before `i` only when `i > 2`.
- The newline is printed once, after the loop. That is what makes the output one line, even an empty one.
- The loop runs about `n` / 2 rounds: 5 rounds for `n` = 10, 3 rounds for `n` = 7.

### Brute force

Check every house number from 1 to `n`, and keep the ones with no remainder when divided by 2:

```text
READ n
k ← 1
first ← true
WHILE k <= n:
    IF k % 2 == 0:
        IF NOT first: PRINT " "
        PRINT k
        first ← false
    k ← k + 1
PRINT newline
```

It works, and it follows the meaning of "even" word for word. But half of its rounds do nothing except reject an odd number. It also needs a separate `first` flag for the spaces.

### Optimal

Step by 2, so every round lands on an even number:

```text
READ n
i ← 2
WHILE i <= n:
    IF i > 2: PRINT " "
    PRINT i
    i ← i + 2
PRINT newline
```

Every round prints a number, and the first number is easy to spot, because it is 2.

**A wrong turn: stepping by 1.** If you start at 1 and write `i++` by habit, the loop prints every house number: `1 2 3 4 5 6 7 8 9 10`. The odd numbers sneak in. The change line decides which numbers the loop visits, so it must be `i += 2`.

**Another wrong turn: starting at 0.** 0 is an even number, so `i = 0` feels right. But the lane has no house number 0, and the problem asks for the numbers from 2. Every line now starts with an extra `0`, and for `n` = 1 the program prints `0` instead of an empty line.

> **Note:** Before you write a loop, say aloud the first value and the last value it must visit. Here: "first 2, last the biggest even number that is at most `n`". Then check your start and your condition against those two values.

## Writing The Solution

Check these before you submit:

- Does `i` start at 2, not at 0 or 1?
- Does `i` grow by 2 each round?
- Is the condition `i <= n`, so that an even `n` is printed?
- Is there a space before every number except the first, and no space at the end?
- Is the newline printed once, after the loop?
- For `n` = 1, does the program print just an empty line?

[[code-tabs]]

In Java, the line is built in a `StringBuilder` and printed once: with 50000 numbers, printing piece by piece would be slow. In C and C++, printing each number straight away is fast enough.

## Testing / Reflection

Let us dry-run the code on the first sample, `10`.

[[visual:even-dry-run]]

| Round | i | space first? | line so far | i after |
|---|---|---|---|---|
| 1 | 2 | no | `2` | 4 |
| 2 | 4 | yes | `2 4` | 6 |
| 3 | 6 | yes | `2 4 6` | 8 |
| 4 | 8 | yes | `2 4 6 8` | 10 |
| 5 | 10 | yes | `2 4 6 8 10` | 12 |

Now `i` is 12, `12 <= 10` is false, and the loop stops. The newline ends the line. 5 rounds for `n` = 10.

**What is the time complexity?** O(n): about `n` / 2 rounds. The brute force does `n` rounds. Both are O(n), but the step of 2 does half the work.

**What is the space complexity?** O(1) in C and C++, which print as they go. The Java and Python tabs build the line first, so they use space for the output text itself.

**Interesting observations.**

- After the loop, `i` is the first even number bigger than `n`: 12 for `n` = 10, and 8 for `n` = 7.
- For an odd `n`, the counter jumps over `n`. That is why the condition must be `<=` or `<` and never `==` or `!=`: with `i != n` and an odd `n`, the loop would never stop.
- The judge ignores spaces at the end of a line, but a space at the start of the line, or 2 spaces in a row, is a wrong answer.

**Common mistakes.**

- Stepping by 1, so odd numbers appear.
- Starting at 0, so an extra `0` appears.
- Writing `i < n`, so an even `n` is lost.
- Printing a newline inside the loop, so each number goes on its own line.
- Printing a space before the first number.
- Using `while (i != n)`, which never stops for an odd `n` and gives Time Limit Exceeded.

> **Note:** A loop with a step bigger than 1 can jump over its end value. Always stop it with `<=` or `<`, which also catch a value that was jumped over.

**Related problems.** `table-of-n` prints one line per round, so it has no spaces to manage between rounds. `count-digits-while` also changes its variable by something other than 1 each round: it divides by 10.

**Interview follow-up.** How would you print the odd house numbers, on the other side of the lane? Start at 1 and keep the step of 2; the first number is now 1, so the space test becomes `i > 1`. Then ask: how many numbers are printed for a given `n`? Work it out for `n` = 7 and `n` = 10 by hand.

**Start at the first value you need, step by exactly the gap between values, stop with `<=`, and put the space between numbers, never before the first one.**
