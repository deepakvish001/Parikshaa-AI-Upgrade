## Problem

**Read 2 whole numbers `a` and `b`, with 1 ≤ a ≤ b ≤ 10^9 and b − a ≤ 10^5. Count the numbers from `a` to `b`, both included, that read the same from both ends.**

```text
Input:  8 12
Output: 3
```

In the lesson you checked one number: copy it, reverse the copy, compare. Here you do that check for every number of a range and count the yes answers. So the program has 2 loops: a `for` loop that walks from `a` to `b`, and inside it the `while` digit loop that reverses the current number. A loop inside a loop is fine here; the next chapters study this shape properly.

## Understand The Problem

**Input.** One line with `a` and `b`. The starter has read them.

- Is `b` part of the range? **Yes.** "From `a` to `b`, both included." A range from 8 to 12 has 5 numbers: 12 − 8 + 1.
- Is a 1-digit number a palindrome? **Yes.** 7 read backwards is still 7.
- Can `a` equal `b`? **Yes.** Then there is 1 token, and the answer is 0 or 1.
- How many numbers at most? b − a ≤ 10^5, so at most 100001 numbers.
- Do we need 64 bits? **No.** Every number is at most 10^9, and its reverse is at most 999999999. Both fit in an `int`.

**Output.** One whole number: the count. It can be 0.

> **Note:** A number with a 0 at the end is never a palindrome here. Its reverse loses the 0: 10 reversed is 1, and 120 reversed is 21. A number never starts with 0, so it cannot match.

## Coming Up With The Solution

Let us check some ranges by hand.

**Example 1:** `8 12` → `3`

Why this example? It is the first sample and shows all the cases in 5 numbers. 8 and 9 are 1-digit palindromes. 10 reverses to 1, so no. 11 reverses to 11, so yes. 12 reverses to 21, so no. The count is 3.

**Example 2:** `120 250` → `13`

Why this example? It is the second sample. In the 100s, the palindromes are 1?1: 121 to 191 here, that is 8 of them. In the 200s they are 2?2: 202 to 242, that is 5. The pattern helps you check your program by hand.

**Example 3:** `121 121` → `1`

Why this example? The range has only 1 token, and it is a palindrome. A loop that stops before `b` never looks at it and prints 0.

**Example 4:** `12 21` → `0`

Why this example? No palindrome at all: 11 is just before the range, and 22 is just after. The answer 0 must still be printed.

**Observations.**

- The check for one number is the lesson's palindrome check. Only the loop around it is new.
- The copy `t` must be made again for every `i`, and `rev` must restart at 0 for every `i`.
- Compare `rev` with `i`, the number you started with. After the digit loop, `t` is 0.
- Work: at most 100001 numbers, each with at most 10 digits. That is about 10^6 small steps, which is fast in every language.

> **Note:** The limit b − a ≤ 10^5 is what makes "check every number" fast enough. Checking all numbers from 1 to 10^9 would take about 10^10 steps, far too slow. Always look at how many numbers your loop visits.

### Brute force

Write each number as text and compare the text with its mirror image:

```text
count ← 0
FOR i FROM a TO b:
    s ← i written as text
    IF s equals s backwards: count ← count + 1
PRINT count
```

In Python this is `str(i) == str(i)[::-1]`. Our test tool uses it to check the answers. But it uses strings, which this chapter has not taught for this purpose, and it does not train the digit loop.

### Optimal

```text
READ a, b
count ← 0
FOR i FROM a TO b:          (b included)
    t ← i
    rev ← 0
    WHILE t > 0:
        rev ← rev × 10 + t % 10
        t ← t / 10
    IF rev == i: count ← count + 1
PRINT count
```

The outer loop picks a token. The inner loop reverses a copy of it. The `if` compares and counts. Then the outer loop moves to the next token.

**A wrong turn: `i < b`.** It is easy to write `for (i = a; i < b; i++)` out of habit. Then the last token is never checked. Most ranges still give the right count, because `b` is usually not a palindrome. That makes the bug hard to see. The test `121 121` catches it: the answer is 1, but the loop does not run at all and prints 0.

**Another wrong turn: "a palindrome needs 2 digits".** Some people add `i >= 10` to the condition, thinking 7 is too short to count. The problem says every 1-digit number is a palindrome. For `8 12` that program prints 1 instead of 3.

**One more trap: comparing with `t`.** The digit loop divides `t` down to 0. If the `if` says `rev == t`, it compares with 0, and nothing is ever counted.

## Writing The Solution

Check these before you submit:

- Does the outer loop use `i <= b`, so `b` is included?
- Are `t = i` and `rev = 0` set inside the outer loop, fresh for each `i`?
- Does the `if` compare `rev` with `i`, not with `t`?
- Are 1-digit numbers counted? Try `1 9`: the answer is 9.
- Is the count printed once, after the outer loop?

[[code-tabs]]

In JavaScript, `t / 10` gives a fraction, so the code writes `Math.floor(t / 10)` to cut it, like integer division in the other languages.

## Testing / Reflection

Let us dry-run the code on the first sample, `8 12`.

[[visual:palindromes-dry-run]]

| i | rev after the digit loop | rev == i? | count |
|---|---|---|---|
| 8 | 8 | yes | 1 |
| 9 | 9 | yes | 2 |
| 10 | 1 | no | 2 |
| 11 | 11 | yes | 3 |
| 12 | 21 | no | 3 |

The outer loop ends after `i` = 12, and the program prints 3. For 10, the digit loop gives 0 and then 1: the zero at the end disappears, which is why 10 is not a palindrome.

**What is the time complexity?** O((b − a + 1) · d), where `d` is the number of digits, at most 10. With the limits that is about 10^6 steps. **Space** is O(1).

**Interesting observations.**

- Between 1 and 9 every number counts; between 10 and 99 only 11, 22, …, 99 count, that is 9. Between 100 and 999 there are 90: the first digit has 9 choices and the middle has 10.
- Palindromes get rarer as numbers grow. Near 10^9, a range of 10^5 numbers has only about 10 of them.
- Every palindrome with an even number of digits is a multiple of 11. Try 1221 / 11 = 111.

**Common mistakes.**

- Stopping at `i < b`.
- Not counting 1-digit numbers.
- Comparing `rev` with `t` after the loop.
- Setting `rev = 0` once, before the outer loop, so it keeps old digits.
- Changing `i` itself in the digit loop, which breaks the outer loop.

> **Note:** When a loop works on the loop counter `i`, always copy it first. The digit loop destroys its number, and the `for` loop still needs `i` to move to the next token.

**Related problems.** `base-b-to-decimal` uses the same digit loop with a growing place value. `next-palindrome-number` uses this palindrome check too, but walks forward until the first palindrome appears.

**Interview follow-up.** Could you count the palindromes up to 10^9 without checking every number? Hint: a palindrome is fixed by its first half. How many 9-digit palindromes are there?

**For each `i` from `a` to `b`, reverse a fresh copy of `i` and count it when the reverse equals `i`; include `b`, and count the 1-digit numbers too.**
