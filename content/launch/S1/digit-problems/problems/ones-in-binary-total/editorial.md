## Problem

**Read a whole number `n` from 1 to 10^6. Write every number from 1 to `n` in binary and count all the 1 digits. Print the total.**

```text
Input:  5
Output: 7
```

The lesson showed that the digit loop works in any base. With 2 in place of 10, `t % 2` gives the last binary digit and `t / 2` drops it. A binary digit is always 0 or 1, so adding the binary digits of a number counts its 1s. This problem runs that loop for every number from 1 to `n` and keeps one running total. There are 2 new skills here. You put a `while` loop inside a `for` loop, and you estimate how much work the program does before you trust it.

## Understand The Problem

**Input.** One whole number `n`, the last number Prakruti's board shows. The starter has read it.

- Which numbers are shown? 1, 2, 3, …, `n`. Both 1 and `n` count. The board never shows 0, but 0 has no 1s anyway.
- What do we count? The 1 digits only, not all the binary digits. 4 is `100` in binary: 3 digits, but only 1 one.
- How big can `n` be? 10^6.

**How `% 2` and `/ 2` read a number.** Take 6. First 6 % 2 = 0, the last binary digit, and 6 / 2 = 3. Then 3 % 2 = 1 and 3 / 2 = 1. Then 1 % 2 = 1 and 1 / 2 = 0, so the loop stops. The digits came out 0, 1, 1, from the right, so 6 is `110` in binary, and their sum 0 + 1 + 1 = 2 is its number of 1s. Here we never need the digits in the right order, because a sum does not care about order. That is why this problem is easier than printing the binary form.

**Output.** One whole number: the total count of 1s.

**Do we need 64 bits?** Let us estimate the largest answer before writing code. 2^19 is 524288 and 2^20 is 1048576. So every number up to 10^6 is below 2^20, and has at most 20 binary digits. Even if every one of those digits were a 1, the total for 10^6 numbers would be at most 20 × 10^6 = 2 × 10^7. An `int` holds up to about 2.1 × 10^9. So an `int` is more than enough. The real answer for 10^6 is 9884999, about half of that rough bound, because about half of all binary digits are 1s.

> **Note:** Estimating the size of the answer is part of solving a problem. Here a quick bound, 20 digits times 10^6 numbers, shows that the total cannot overflow an `int`. When the bound is close to 2^31 − 1, switch to 64 bits; when it is far below, an `int` is fine.

## Coming Up With The Solution

Let us build a small table first. For each number from 1 to 8, write it in binary, count its 1s, and count how many rounds the inner loop needs, which is the number of binary digits.

| i | binary | 1s | inner rounds | total so far |
|---|---|---|---|---|
| 1 | 1 | 1 | 1 | 1 |
| 2 | 10 | 1 | 2 | 2 |
| 3 | 11 | 2 | 2 | 4 |
| 4 | 100 | 1 | 3 | 5 |
| 5 | 101 | 2 | 3 | 7 |
| 6 | 110 | 2 | 3 | 9 |
| 7 | 111 | 3 | 3 | 12 |
| 8 | 1000 | 1 | 4 | 13 |

The last column gives the answer for every `n` up to 8. Now some examples with reasons.

**Example 1:** `5` → `7`

Why this example? It is the first sample. From the table: 1 + 1 + 2 + 1 + 2 = 7. Look at 5 = `101`: the inner loop takes 1, then 0, then 1, so it adds 1 + 0 + 1 = 2. The 0 in the middle adds nothing, but the loop still spends a round on it.

**Example 2:** `8` → `13`

Why this example? It is the second sample, and it ends on a power of 2. 8 = `1000` has 4 binary digits but only one 1. A program that counts digits instead of 1s would add 4 here, not 1.

**Example 3:** `1` → `1`

Why this example? It is the smallest input. The outer loop runs once, the inner loop runs once, and it adds 1 % 2 = 1. A loop that runs `i` from 0 to `n − 1` only looks at 0 and prints 0.

**Example 4:** `7` → `12`

Why this example? 7 = `111` is all ones. For numbers like 1, 3, 7, 15 (that is 2^k − 1), the total has a neat form: k × 2^(k − 1). For 7, k = 3, so 3 × 4 = 12. It is a good way to check the program by hand on big inputs: 1023 = 2^10 − 1 gives 10 × 512 = 5120.

**Observations.**

- The inner loop for `i` runs once per binary digit of `i`, so 1 round for 1, 2 rounds for 2 and 3, 3 rounds for 4 to 7, and so on. Numbers from 2^(k − 1) to 2^k − 1 all need k rounds.
- Each round adds `t % 2`, which is 0 or 1. So the total grows by 1 only on the rounds that see a 1.
- The total keeps growing across numbers. It must be set to 0 once, before the outer loop, and never reset inside it.
- The inner loop destroys its number, so it works on a copy `t` of `i`. The outer loop still needs `i` to move on.

**How much work is it?** This is the key question for a loop inside a loop. The outer loop runs `n` times. The inner loop runs at most 20 times for any number up to 10^6. So the total number of inner rounds is at most 20 × 10^6 = 2 × 10^7. The exact count for 10^6 is 18951445, close to that bound, because most numbers below 10^6 have 19 or 20 binary digits. A computer does about 10^8 to 10^9 simple steps per second in C, C++ or Java, so 2 × 10^7 steps take a few hundredths of a second. In Python each step is slower, but 2 × 10^7 simple steps still fit in the time limit.

> **Note:** For a loop inside a loop, multiply: (how many times the outer loop runs) × (how many times the inner loop runs, at most). Here that is 10^6 × 20. If the product is around 10^8 or less, a simple program is usually fast enough.

**Build it in 2 stages.** First write and test the inner part alone: for one number `t`, add up `t % 2` while `t > 0`. Check it on 5 (answer 2), 8 (answer 1) and 7 (answer 3). Only when that works, wrap it in the `for` loop and move the total outside. Building a loop inside a loop in 2 steps means that when something is wrong, you know which loop to look at.

### Brute force

Let the language write each number in binary for you:

```text
total ← 0
FOR i FROM 1 TO n:
    s ← i written in binary, as text
    total ← total + (number of '1' characters in s)
PRINT total
```

In Python, `bin(5)` is the text `"0b101"`, and `.count("1")` counts its 1 characters. Our test tool uses this to check the answers. It is short, but it hides the base 2 digit loop that this chapter teaches, and C has no such ready tool.

### Optimal

```text
READ n
ones ← 0
FOR i FROM 1 TO n:
    t ← i
    WHILE t > 0:
        ones ← ones + t % 2
        t ← t / 2
PRINT ones
```

The outer loop picks a number. The inner loop is the lesson's digit loop with 2 in place of 10. Because each binary digit is 0 or 1, the line `ones ← ones + t % 2` adds 1 exactly when the digit is a 1.

Both approaches do about the same amount of work, O(n · log n), because writing a number in binary also takes one step per binary digit. The loop version is the one to know, because it works in every language and explains what the text version does inside.

**A wrong turn: counting from 0 to `n − 1`.** Many loops in programming start at 0 and stop before `n`. If you write `for (i = 0; i < n; i++)` out of habit, 0 is counted (it adds nothing) and `n` is missed. For `n` = 5 the program adds 1 + 1 + 2 + 1 = 5 and prints 5 instead of 7. The story says the board shows 1 to `n`, so the loop must be `for (i = 1; i <= n; i++)`.

**Another wrong turn: counting digits instead of 1s.** The digit-count loop from the lesson adds 1 every round: `count = count + 1`. If you copy that line here, you count every binary digit, the 0s too. For `n` = 5 that gives 1 + 2 + 2 + 3 + 3 = 11 instead of 7. Look at the inner rounds column of the table: that is what this wrong program adds up. The fix is to add the digit itself, `t % 2`, not 1.

**One more trap: resetting the total.** If `ones = 0` is written inside the outer loop, each number starts the count again. At the end only the 1s of `n` are left: for 5 it prints 2. Put the reset once, before the outer loop.

## Writing The Solution

Check these before you submit:

- Does the outer loop run `i` from 1 to `n`, with `i <= n`?
- Is `ones = 0` set once, before the outer loop?
- Does the inner loop work on a copy `t = i`, not on `i` itself?
- Does the inner loop add `t % 2`, not 1?
- Does it divide by 2, not by 10?
- Is the total printed once, after both loops?

[[code-tabs]]

In JavaScript, `t / 2` gives a fraction for odd `t`, so the code uses `Math.floor(t / 2)`. In Python, write `t // 2` for the same reason. All values fit in an ordinary `int` in C, C++ and Java, and in a `Number` in JavaScript.

## Testing / Reflection

Let us dry-run the code on the first sample, `5`.

[[visual:binary-ones-dry-run]]

| i | t values in the inner loop | digits added | ones after i |
|---|---|---|---|
| 1 | 1 | 1 | 1 |
| 2 | 2, 1 | 0, 1 | 2 |
| 3 | 3, 1 | 1, 1 | 4 |
| 4 | 4, 2, 1 | 0, 0, 1 | 5 |
| 5 | 5, 2, 1 | 1, 0, 1 | 7 |

After `i` = 5 the outer loop ends and the program prints 7. Count the inner rounds: 1 + 2 + 2 + 3 + 3 = 11. That is the work, and it is also exactly what the "count digits" mistake would print.

**Checking big inputs by hand.** Use the all-ones numbers: 1023 = 2^10 − 1 gives 10 × 512 = 5120, 65535 = 2^16 − 1 gives 16 × 32768 = 524288, and 524287 = 2^19 − 1 gives 19 × 2^18 = 4980736. One step further, a power of 2 adds just one 1: 1024 gives 5121. These checks need no computer, so they test your program against something you trust.

**What is the time complexity?** O(n · log n): `n` numbers, and about log2 of the number rounds for each. With `n` = 10^6 that is at most about 2 × 10^7 inner rounds. **Space** is O(1): just `i`, `t` and `ones`.

**What if `n` were 10^9?** Then the numbers have up to 30 binary digits, and the loop would need about 10^9 × 30 = 3 × 10^10 rounds: far too slow. The total would also be about 1.5 × 10^10, past 2^31 − 1, so it would need 64 bits. The limits of this problem were chosen so that the simple loop is enough; the interview follow-up below shows the faster way.

**Interesting observations.**

- The last binary digit goes 1, 0, 1, 0, … as `i` grows, so about half of all numbers are odd. The same is true of every other binary column, which is why about half of all binary digits are 1s.
- For `n` = 2^k − 1 the total is exactly k × 2^(k − 1). Each of the k columns has a 1 in exactly half of the 2^k numbers from 0 to 2^k − 1.
- Going from 2^k − 1 to 2^k adds only one 1, because 2^k is a 1 followed by zeros: 1023 gives 5120, and 1024 gives 5121.
- The answer for 10^6 is 9884999, about 9.9 × 10^6, safely inside an `int`.

**Common mistakes.**

- Looping from 0 to `n − 1`, so `n` itself is missed.
- Adding 1 per round, which counts all binary digits.
- Resetting the total inside the outer loop.
- Running the inner loop on `i` itself, which breaks the outer loop.
- Dividing by 10 out of habit, which takes decimal digits, not binary ones.
- Switching to 64 bits "to be safe" is not wrong, but it is worth knowing why it is not needed.

> **Note:** A small table of the first few cases, like the one for 1 to 8, is the best test data you can make by hand. It gives the right answer for every small `n`, and it shows at once which column a wrong program is adding.

**Related problems.** `lucky-ticket-next` also runs a digit loop on many numbers in a row, but it stops at the first number that passes a test. `decimal-to-binary` prints the binary digits of one number in the right order, instead of only counting the 1s.

**Interview follow-up.** Can you find the total without visiting every number? Hint: count column by column. The last binary column has a 1 in every second number, the next column in 2 out of every 4 numbers, the next in 4 out of every 8, and so on. For each column, count the full blocks up to `n` and add the part of the last block. That takes about 20 steps instead of 2 × 10^7.

**Run the base 2 digit loop, `ones += t % 2` and `t /= 2`, on a copy of every `i` from 1 to `n`, keep one total set to 0 before the loop, and estimate the work: 10^6 × 20 steps is fast, and the total fits in an `int`.**
