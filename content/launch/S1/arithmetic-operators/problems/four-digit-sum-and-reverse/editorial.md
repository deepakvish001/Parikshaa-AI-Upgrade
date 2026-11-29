## Problem

**A token number `n` has exactly 4 digits. Print 2 numbers on one line: the sum of its digits, and `n` written backwards as a whole number (so `1200` gives `21`).**

```text
Input:  4721
Output: 14 1274
```

In the 2-digit problem we had only 2 pieces: `n / 10` and `n % 10`. With 4 digits, the middle digits need both operators together. This is the full digit toolkit of the chapter.

## Understand The Problem

**Input.** One whole number `n`, from 1000 to 9999. The starter has already read it into an `int`.

- Is the first digit ever 0? **No.** `n` is at least 1000, so the thousands digit is 1 to 9.
- Can the other digits be 0? **Yes**, any of them. A 0 at the end of `n` ends up at the front of the reverse, and then it is dropped.
- Is overflow a risk? No. The sum is at most 9 × 4 = 36 and the reverse is at most 9999.

**Output.** One line: the digit sum, one space, then the reverse. The sum comes **first**.

**Process.** Split `n` into 4 digits, add them, and build the reverse from the same 4 digits.

> **Note:** The pattern for any digit is "divide to bring it to the end, then `% 10` to keep only it". The hundreds digit of 4721: 4721 / 100 = 47 brings the 7 to the end, and 47 % 10 = 7 keeps it.

Let us name the digits from the left: `d1` is thousands, `d2` hundreds, `d3` tens and `d4` ones. Then n = d1 × 1000 + d2 × 100 + d3 × 10 + d4. That is just place value from primary school.

| Digit | Code | For 4721 |
|---|---|---|
| thousands `d1` | `n / 1000` | 4 |
| hundreds `d2` | `n / 100 % 10` | 7 |
| tens `d3` | `n / 10 % 10` | 2 |
| ones `d4` | `n % 10` | 1 |

## Coming Up With The Solution

Let us try a few tokens by hand.

**Example 1:** `4721` → `14 1274`

Why this example? It is the first sample, with 4 different digits and no zeros. Sum 4 + 7 + 2 + 1 = 14. Reverse: the ones digit 1 goes to the thousands place, and so on: 1 × 1000 + 2 × 100 + 7 × 10 + 4 = 1274.

**Example 2:** `1200` → `3 21`

Why this example? It is the second sample, and it shows the zeros. Sum 1 + 2 + 0 + 0 = 3. Reverse: 0 × 1000 + 0 × 100 + 2 × 10 + 1 = 21. Printing the 4 digits side by side would show `0021`.

**Example 3:** `5005` → `10 5005`

Why this example? Zeros in the **middle** do not vanish. 5005 backwards is 5005: the 2 zeros stay between the fives. Only zeros that land at the front are dropped, and the number-building formula handles that by itself.

**Example 4:** `1234` → `10 4321`

Why this example? It catches the most common slip: writing the hundreds digit as `n / 100` without `% 10`. That gives 12, not 2, and the sum becomes 1 + 12 + 3 + 4 = 20. Every digit must be between 0 and 9; if one is not, a `% 10` is missing.

**Observations.**

- Each middle digit needs 2 steps: `/` to move it to the end, `%` to cut off the rest.
- `/` and `%` are on the same level, so `n / 100 % 10` runs left to right as `(n / 100) % 10`. No brackets needed.
- The sum does not change when you reverse the number. 4721 and 1274 both have digit sum 14.

### Brute force

Treat the token as text, as you would on paper:

```text
READ n as text, for example "1200"
sum ← 0
FOR each character c of the text:
    sum ← sum + (value of c as a digit)
backwards ← the text in reverse order   ("0021")
PRINT sum, backwards as a number        (3 21)
```

This works and makes a good checker. But it needs loops and text tools you have not met yet, and later problems (like "is the digit sum even?") are easier with numbers than with text.

### Optimal

```text
READ n
d1 ← n / 1000
d2 ← (n / 100) % 10
d3 ← (n / 10) % 10
d4 ← n % 10
PRINT d1 + d2 + d3 + d4, then d4 × 1000 + d3 × 100 + d2 × 10 + d1
```

**A wrong turn.** "I have the 4 digits, so I will just print them backwards." In C: `printf("%d %d%d%d%d", s, d4, d3, d2, d1)`. For 4721 it prints `14 1274`, perfect. For 1200 it prints `3 0021`. The board shows numbers, and a number never starts with 0.

**Another wrong turn.** Forgetting `% 10` on a middle digit, as in Example 4. For 4721, `n / 100` is 47. The program then prints `54 1674`, and both numbers are wrong. One missing operator spoils the whole line.

> **Note:** A quick self-check: after splitting, every digit must be from 0 to 9, and `d1 × 1000 + d2 × 100 + d3 × 10 + d4` must give back `n`. If either check fails, fix the split before anything else.

**A third wrong turn.** Printing the reverse first and the sum second. The numbers are right, but the line is `1274 14`, and the judge compares the whole line.

## Writing The Solution

The work is 6 short lines. Check these before you submit:

- Are the 4 digits `n / 1000`, `n / 100 % 10`, `n / 10 % 10` and `n % 10`?
- Is the reverse built as a number with `* 1000`, `* 100`, `* 10`?
- Is the sum printed first, then one space, then the reverse?
- In JavaScript, did I use `Math.floor` before every `% 10`? JS `/` keeps the fraction.
- Did I test `1200` (zeros at the end) and `5005` (zeros in the middle)?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `4721`.

[[visual:chai-token-dry-run]]

| Step | n | d1 | d2 | d3 | d4 | s | rev | printed |
|---|---|---|---|---|---|---|---|---|
| read | 4721 | – | – | – | – | – | – | – |
| digits | 4721 | 4 | 7 | 2 | 1 | – | – | – |
| sum | 4721 | 4 | 7 | 2 | 1 | 14 | – | – |
| rev | 4721 | 4 | 7 | 2 | 1 | 14 | 1274 | – |
| print | 4721 | 4 | 7 | 2 | 1 | 14 | 1274 | `14 1274` |

Now do `1200` on paper: d1 = 1, d2 = 2, d3 = 0, d4 = 0, s = 3, rev = 0 + 0 + 20 + 1 = 21. The printed line is `3 21`.

**What is the time complexity?** O(1). A fixed number of `/`, `%`, `*` and `+` for any 4-digit token.

**What is the space complexity?** O(1): 7 small `int` boxes.

**Interesting observations.**

- `n` and its reverse always differ by a multiple of 9, as in the 2-digit problem. 4721 − 1274 = 3447 = 383 × 9.
- A number and its digit sum leave the same remainder when divided by 9. 4721 % 9 = 5 and 14 % 9 = 5. This is the old "casting out nines" check.
- With a loop, the same `% 10` and `/ 10` steps work for numbers of any length. That is the digit chapter later in S1.

**Common mistakes.**

- Printing the digits side by side, which keeps zeros in front.
- `n / 100` without `% 10` for the hundreds digit.
- Printing the 2 numbers in the wrong order.
- In JavaScript, `n / 100 % 10` without `Math.floor`, which gives about 7.21 for 4721.

> **Note:** For digit problems, always test a number with zeros at the end and a number with zeros in the middle. They break different mistakes.

**Related problems.** `swap-digits-two-digit` is the 2-digit version, with only `/ 10` and `% 10`. `day-of-week-after` uses `%` to wrap around instead of to cut a digit off.

**Interview follow-up.** How would you check if a token is a "palindrome", the same backwards? Compare `n` with `rev`: 1001 and 5005 are, 4721 is not. You will write that test with an `if` in a later chapter.

**Pull out a digit with "divide, then `% 10`", and build a new number with place values, so zeros in front disappear by themselves.**
