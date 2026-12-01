## Problem

**Kavita stamps a ticket number `n` with a stamp that has one wheel per digit. For each of `t` numbers, print how many decimal digits `n` has. `n` can be as large as 10^18.**

```
Input:
4
7
10
4096
99999

Output:
1
2
4
5
```

The number 7 needs 1 wheel. The number 10 is the first number that needs 2 wheels. The number 4096 needs 4 wheels, and 99999 is the largest number that still fits on 5 wheels.

## Understand The Problem

Let's not jump to a solution. Let's read the problem slowly and ask questions first; it lowers the chance of a silly mistake.

> **Note:** In an interview, ask about the input before you write code. "How large can n be?" decides the type, and here it also decides which tools are safe.

Break the statement into parts:

- **One wheel per digit.** So the answer is the number of decimal digits of `n`. Leading zeros are not printed, so 4096 has 4 digits, not 5.
- **`n` is at least 1.** We never have to decide how many digits 0 has.
- **`t` questions.** One answer per line.

The shape of the solution, before we know it:

```
digits(n) -> how many decimal digits n has
```

### Questions about the input

- How small can `n` be? **1.** The answer is 1.
- How large can `n` be? **10^18 = 1000000000000000000**, which has 19 digits.
- Does 10^18 fit in a 32-bit `int`? **No.** It needs `long long` (C++) or `long` (Java).
- How many questions? **1 to 100.**

### Questions about the output

- What is the smallest answer? **1**, for `n` from 1 to 9.
- What is the largest answer? **19**, and only `n = 10^18` gets it.

The answer is tiny. The danger is the input: it is huge, and some tools quietly lose its last digits.

## Coming Up With The Solution

Let's build the 10^k table first. It is the key to this whole chapter.

| digits | smallest number | largest number |
|---|---|---|
| 1 | 1 | 9 |
| 2 | 10 | 99 |
| 3 | 100 | 999 |
| 4 | 1000 | 9999 |
| d | 10^(d−1) | 10^d − 1 |

So `n` has `d` digits exactly when **10^(d−1) ≤ n < 10^d**. Every row starts at a power of 10. Every row ends just before the next power of 10.

Let's try a few examples by hand.

**Example 1:** `n = 7` → 1 digit.

**Why this example?** It is in the first row. A program that starts the count at 0 and stops too early prints 0 here.

**Example 2:** `n = 10` → 2 digits.

**Why this example?** It is the first number of the second row. Every power of 10 starts a new row, so this is where off-by-one bugs appear.

**Example 3:** `n = 999999999999999999` (18 nines) → 18 digits.

**Why this example?** It is the last number of row 18. It sits right next to 10^18, and a `double` cannot tell the two apart.

**Example 4:** `n = 10^18` → 19 digits.

**Why this example?** It is the largest input. It checks that the type is 64-bit.

Now the walk. Take `n = 4096` and cut off the last digit with integer division by 10:

- Start: `n = 4096`, digits = 0.
- `4096 / 10 = 409`. digits = 1.
- `409 / 10 = 40`. digits = 2.
- `40 / 10 = 4`. digits = 3.
- `4 / 10 = 0`. digits = 4.
- `n` is 0, so stop. Answer 4.

Each division removes exactly 1 digit. When nothing is left, the count of divisions is the count of digits. This is the same as walking down the 10^k table one row at a time.

Observations:

- A number with `d` digits needs exactly `d` divisions by 10.
- The loop runs at most 19 times, because `n ≤ 10^18`. That is the logarithm in action: the number of digits of `n` is about log10(n), so the work grows very slowly.
- No step of the loop is ever larger than `n`, so nothing can overflow.

### Brute force

Turn the number into text and count the characters. In Python `len(str(n))` is correct, because Python reads the input as an exact integer. In C++ you can read `n` as a `string` and print its length.

This is a fine answer for this problem. But the goal of the chapter is to see how digits and powers of 10 are linked, so let's look at the maths way too.

A tempting shortcut is the formula `digits = floor(log10(n)) + 1`. In C++ people write `(int)log10((double)n) + 1`. The idea is right: log10 tells you the row in the 10^k table. **But this gives the wrong answer!** A `double` keeps only about 15 to 16 decimal digits. The number 999999999999999999 has 18 nines. Turned into a `double`, it becomes exactly 1e18. Then log10 gives exactly 18, and the program prints 19. The same thing happens for 15, 16 and 17 nines on a normal compiler.

> **Note:** A `double` has 53 bits for its digits. 2^53 is about 9·10^15. Any whole number above that may be rounded when you turn it into a `double`. Java's `Math.log10` has the same problem, and so does reading the input with `StreamTokenizer`, which stores every number as a `double`.

### Optimal

Divide by 10 until `n` becomes 0, and count the divisions:

```
digits = 0
while n > 0:
    n = n / 10      (integer division)
    digits = digits + 1
print digits
```

Why is this always right? Say `n` has `d` digits, so 10^(d−1) ≤ n < 10^d. After 1 division, 10^(d−2) ≤ n < 10^(d−1): the number moved up 1 row in the table. After `d − 1` divisions it is in row 1, a number from 1 to 9. One more division makes it 0. So the loop runs exactly `d` times.

A second integer way uses the table directly: start with `p = 1` and multiply by 10 while `p ≤ n`. Be careful in C++ and Java: `p` can reach 10^19 when `n = 10^18`, and 10^19 does not fit in a signed 64-bit type. The division loop never has this problem, so the reference code uses it.

## Writing The Solution

If the table and the loop are clear, this part is easy. Sanity checks first:

- Is `n` read as **64-bit** (`long long`, `long`)? In Java, is it read with `Long.parseLong`, not `Integer.parseInt` and not `StreamTokenizer`?
- Does the loop run while `n > 0`, not while `n >= 10`?
- Does the count start at **0**?
- In JavaScript, is `n` a `BigInt`? 10^18 is far above 2^53.

[[code-tabs]]

> **Note:** No `log10`, no `pow`, no `double` anywhere. When an answer must be exact, stay with integers.

## Testing / Reflection

Let's run the code on two numbers, 7 and 4096, and watch `n` lose one digit per step.

[[visual:digits-dry-run]]

**Time complexity:** O(number of digits) per question, which is O(log n): at most 19 steps, so at most 19 · 100 steps in all.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **The number of digits is the row in the 10^k table.** 10^(d−1) ≤ n < 10^d means `n` has `d` digits.
- **Dividing by 10 is a log10 that never rounds.** The loop count is floor(log10(n)) + 1, computed with exact integers.
- **The `double` trap starts near 10^15.** Below that the log10 formula usually works, so small tests do not catch it.

Common mistakes:

- Using `log10` on a `double` (wrong for 999999999999999999).
- Looping while `n >= 10` with the count starting at 0 (every answer 1 too small).
- Reading `n` into an `int` (crashes or overflows above 2147483647).

Related problems in this chapter: `halving-steps` (the same loop, but dividing by 2) and `doubling-to-reach` (the table idea, built upwards).

Interview follow-ups:

- How many binary digits does `n` have? Divide by 2 instead of 10. In C++ `64 - __builtin_clzll(n)` does it in one step; in Java `64 - Long.numberOfLeadingZeros(n)`.
- What if `n` had 10^5 digits? Then it does not fit in any type: read it as a string and print its length.

**Revision card:** `n` has `d` digits when 10^(d−1) ≤ n < 10^d; divide by 10 until 0 and count; never `log10` on a `double` near 10^18.

**When the answer must be exact, count with integers and leave floating point alone.**
