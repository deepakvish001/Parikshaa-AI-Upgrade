## Problem

**A highway milestone shows a 3-digit number `n`, from 100 to 999. Print the sum of its 3 digits. Take the digits out with `/` and `%`, with no loop.**

```text
Input:  472
Output: 13
```

You can see the digits 4, 7 and 2 with your eyes. But the program does not see digits. It sees one number, four hundred seventy-two. Our job is to cut that number into its 3 digits using only arithmetic.

## Understand The Problem

**Input.** One whole number `n` with exactly 3 digits. The starter has already read it into an `int`.

- Smallest `n`? 100. Its digits are 1, 0 and 0, so the sum is 1.
- Largest `n`? 999. Its digits are 9, 9 and 9, so the sum is 27.
- Can a digit be 0? **Yes**, the tens or the ones digit (like 905 or 190). A 0 digit adds nothing, but it still has a place.

**Output.** One number, the sum.

**Process.** 3 steps: find each digit, then add them.

Think about how our numbers are built. 472 means 4 hundreds, 7 tens and 2 ones: 472 = 4 × 100 + 7 × 10 + 2. Each digit is a count of a "place": hundreds, tens, ones. So "find a digit" means "how many full hundreds", "how many full tens after the hundreds", and "what is left in the ones place". Those are division and remainder questions.

> **Note:** 2 facts from the lesson do all the work. `n % 10` is the last digit. `n / 10` is the number with the last digit dropped. Every digit trick in this course is built from these 2.

## Coming Up With The Solution

Let us try some numbers.

**Example 1:** `472` → `13`

Why this example? It is the first sample, with 3 different digits. `472 / 100` = 4 (4 full hundreds). `472 % 10` = 2 (the last digit). For the middle digit, `472 / 10` = 47, and `47 % 10` = 7. Sum: 4 + 7 + 2 = 13.

**Example 2:** `905` → `14`

Why this example? It is the second sample. The tens digit is 0: `905 / 10` = 90, and `90 % 10` = 0. The sum is 9 + 0 + 5 = 14. It shows that a 0 in the middle causes no trouble.

**Example 3:** `100` → `1`

Why this example? It is the smallest input. Both lower digits are 0. `100 / 100` = 1, and the other 2 digits come out as 0.

**Example 4:** `999` → `27`

Why this example? It is the largest input and the largest sum. Wrong formulas give very big answers here, like 9 + 99 + 9 = 117, so it is a good test.

**Observations.**

- The hundreds digit is `n / 100`. Since `n` is at most 999, this is 1 to 9. We do not need `% 10` on it.
- The ones digit is `n % 10`, 0 to 9.
- The tens digit needs both operators: `n / 10` moves it to the last place, and `% 10` keeps only that place.
- Another correct way for the tens digit is `n % 100 / 10`: first keep the last 2 digits (72), then drop the last one (7). Both give the same digit.

### Brute force

Treat the number as text, like reading the milestone letter by letter:

```text
text ← the input as a string
total ← 0
FOR each character ch in text:
    total ← total + (ch as a digit)
PRINT total
```

This is a different idea: it never does arithmetic on the whole number. It needs a loop and text handling, which you meet later, but it is a good independent checker for our formula.

### Optimal

```text
READ n
hundreds ← n / 100
tens     ← (n / 10) % 10
ones     ← n % 10
PRINT hundreds + tens + ones
```

**Precedence check.** `n / 10 % 10` has no brackets. `/` and `%` are on the same level, so they run left to right: first `n / 10`, then `% 10`. That is the order we want. The brackets in the pseudocode only make it clearer.

**A wrong turn.** "The tens digit is `n / 10`." For `472` that is 47, not 7. Division drops the last digit, but it keeps every digit to the left too. The sum becomes 4 + 47 + 2 = 53.

**Another wrong turn.** "The tens digit is `n % 100`." For `472` that is 72, the last 2 digits. It still has the ones digit inside. The sum becomes 4 + 72 + 2 = 78. You need the `/ 10` to drop the 2.

> **Note:** A digit is always 0 to 9. If one of your "digits" can be 47 or 72, the formula is wrong. Print each digit once while testing, and look at them before you add.

## Writing The Solution

Check these before you submit:

- Hundreds with `/ 100` (Python `// 100`).
- Tens with `/ 10` **and then** `% 10`.
- Ones with `% 10`.
- Print only the sum, not the digits.
- In JavaScript, cut each division with `Math.floor`.

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `472`.

[[visual:milestone-digits-dry-run]]

| Step | n | hundreds | tens | ones | total |
|---|---|---|---|---|---|
| read | 472 | – | – | – | – |
| hundreds | 472 | 4 | – | – | – |
| tens | 472 | 4 | 7 | – | – |
| ones | 472 | 4 | 7 | 2 | – |
| add | 472 | 4 | 7 | 2 | 13 |

Then `13` is printed. Check the digits by rebuilding the number: 4 × 100 + 7 × 10 + 2 = 472. If the rebuild works, the digits are right.

**What is the time complexity?** O(1). A few divisions and remainders, then one addition.

**What is the space complexity?** O(1): 5 small `int` boxes.

**Interesting observations.**

- A digit sum tells you something useful: a number is a multiple of 3 exactly when its digit sum is a multiple of 3. 472 has sum 13, so it is not a multiple of 3. 471 has sum 12, and 471 = 3 × 157.
- The same 3 lines also let you build new numbers from the digits. `reverse-three-digit` uses them to turn 472 into 274.
- `n` itself never changes. We only look at it 3 times in different ways.

**Common mistakes.**

- `n / 10` as the tens digit (gives 47).
- `n % 100` as the tens digit (gives 72).
- Python `/` giving 4.72 for the hundreds.
- Printing the 3 digits instead of their sum.

> **Note:** To get the digit in any place, divide to move it to the end, then take `% 10`. For the hundreds digit of a bigger number, that is `n / 100 % 10`. Here `n` is under 1000, so `n / 100` is already one digit.

**Related problems.** `last-digit-and-rest` practises `n % 10` and `n / 10` on their own. `reverse-three-digit` takes the same 3 digits and puts them back in the other order.

**Interview follow-up.** What if `n` could have up to 9 digits? Writing 9 lines works, but it is clumsy. With a loop you would repeat 2 steps: add `n % 10` to the sum, then do `n = n / 10`, until `n` is 0. That is the digit-loop chapter later in S1, and it is built on exactly the 2 facts used here.

**`% 10` keeps the last digit, `/ 10` drops it: together they reach any digit of a number.**
