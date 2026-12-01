## Problem

**Read a whole number `n` from 0 to 10^6. Print the smallest palindrome that is strictly greater than `n`.**

```text
Input:  97
Output: 99
```

A palindrome reads the same from both ends. You already know how to check one number: reverse a copy with the digit loop and compare. This problem adds a search around that check. Try `n + 1`, then `n + 2`, and keep going until the check says yes. The first yes is the answer.

## Understand The Problem

**Input.** One whole number `n`, the meter reading. The starter has read it.

- Must the answer be bigger than `n`? **Yes, strictly.** If `n` is 121, the answer is 131, not 121.
- Can `n` be 0? **Yes.** The next palindrome is 1. Every 1-digit number is a palindrome.
- Can the answer be bigger than 10^6? **Yes.** For 999999 and for 1000000 the answer is 1000001. Your search must not stop at 10^6.
- Does anything need 64 bits? **No.** The largest number we ever try is 1000001.

**Output.** One whole number: the next palindrome.

> **Note:** "Strictly greater" means `>`, not `>=`. So the search starts at `n + 1`. Starting at `n` is a different problem, and it gives a wrong answer exactly when `n` is a palindrome.

## Coming Up With The Solution

Let us search by hand for a few readings.

**Example 1:** `97` → `99`

Why this example? It is the first sample and a short search. 98 reversed is 89, so no. 99 reversed is 99, so yes. The answer is 99, found on the second try.

**Example 2:** `121` → `131`

Why this example? It is the second sample, and `n` itself is a palindrome. We must skip it. 122 to 130 all fail, for example 125 reversed is 521. 131 works. That is 10 tries.

**Example 3:** `99` → `101`

Why this example? The answer has more digits than `n`. 100 reversed is 1, not 100. 101 reversed is 101. Nothing special is needed: the search walks over the jump from 2 to 3 digits by itself.

**Example 4:** `999999` → `1000001`

Why this example? It is the largest jump. The answer is past 10^6, the largest `n`. A loop that tries numbers only up to 10^6 finds nothing and prints nothing.

**Observations.**

- The search always ends: numbers like 9, 99, 999, 9999 are palindromes, so a bigger palindrome always exists.
- The search is short. For every `n` up to 10^6 the answer is at most 1100 steps away; the longest gap is from 998899 to 999999.
- Each try reverses a number of at most 7 digits. So the whole search is at most about 1100 × 7 small steps.
- This chapter does not use `break`. We stop the search with a `found` flag instead.

### Brute force

Try the numbers after `n` as text:

```text
m ← n + 1
WHILE text of m is not equal to text of m backwards:
    m ← m + 1
PRINT m
```

In Python this is `str(m) != str(m)[::-1]`. Our test tool uses it to check the answers. It finds the same answer, but it hides the digit loop that this chapter trains.

### Optimal

```text
READ n
m ← n + 1
found ← false
WHILE NOT found:
    t ← m
    rev ← 0
    WHILE t > 0:
        rev ← rev × 10 + t % 10
        t ← t / 10
    IF rev == m: found ← true
    ELSE: m ← m + 1
PRINT m
```

The outer loop runs once per try. The inner loop reverses a copy `t` of `m`. When the reverse matches, `found` becomes true, `m` stays as it is, and the outer loop ends. When it does not match, `m` moves on by 1.

Why the copy? The digit loop divides `t` down to 0. If we reversed `m` itself, we would lose the number we are testing.

**A wrong turn: starting at `n`.** If the search starts at `m = n`, then for `n` = 121 the first try is 121, which is a palindrome, and the program prints 121. The story says Javed already has that photo. For every `n` that is not a palindrome the bug is hidden, because `n` fails and the search moves on. Only palindrome inputs catch it, so test 7, 121 and 45654.

**Another wrong turn: an upper limit of 10^6.** Some people write `for (m = n + 1; m <= 1000000; m++)`, because the largest `n` is 10^6. But the answer can be bigger than `n`'s limit. For 999999 and 1000000 the loop ends without a palindrome and prints nothing.

> **Note:** A limit on the input is not a limit on the answer. Before you put an upper bound on a search, ask what the largest possible answer is. Here it is 1000001.

## Writing The Solution

Check these before you submit:

- Does the search start at `n + 1`?
- Is there no upper limit on `m`?
- Is the copy `t = m` and `rev = 0` made fresh in each try?
- Does the check compare `rev` with `m`, not with `t`?
- Does `m` grow only when the check fails, so it keeps the answer when `found` becomes true?
- Is the answer printed once, after the outer loop?

[[code-tabs]]

In C, `found` is an `int` used as true or false (1 or 0). In JavaScript, `Math.floor(t / 10)` does the integer division.

## Testing / Reflection

Let us dry-run the code on the first sample, `97`.

[[visual:next-palindrome-dry-run]]

| Try | m | rev | rev == m? | what happens |
|---|---|---|---|---|
| 1 | 98 | 89 | no | m becomes 99 |
| 2 | 99 | 99 | yes | found becomes true |

The outer loop sees `found` is true and stops. The program prints 99.

**What is the time complexity?** O(g · d), where `g` is the number of tries and `d` the number of digits. Here `g` is at most 1100 and `d` at most 7, so the program does at most about 7700 small steps. **Space** is O(1).

**Interesting observations.**

- Gaps between palindromes are not even. After 99 the next is 101, only 2 away. After 998899 the next is 999999, 1100 away.
- Right after a palindrome like 121, the next one usually changes the middle digit: 131. Right after 191, the middle cannot grow, so the outer digits change: 202.
- The answer for 0 is 1, for 9 it is 11, and for 99 it is 101. Every all-nines number jumps to a 1, some zeros and a 1.

**Common mistakes.**

- Starting at `n`, which returns a palindrome `n` itself.
- Stopping the search at 10^6.
- Reversing `m` itself instead of a copy.
- Moving `m` by 1 even after the match, so it prints the answer plus 1.
- Forgetting to reset `rev` to 0 for each try.

> **Note:** Test a search at both kinds of start: an input that is already an answer (121) and one that is not (97). Many search bugs show up on only one of them.

**Related problems.** `palindromes-in-range` uses the same check on every number of a range and counts them. `lucky-ticket-next` is another search forward: it stops at the first ticket that passes a digit test.

**Interview follow-up.** For a 15-digit `n`, trying one number at a time could take very long. Can you build the answer from the first half of `n`, by mirroring it and adding 1 to the half when the mirror is too small?

**Start at `n + 1`, reverse a copy of each try, and stop with a `found` flag at the first match; the answer can be past the input limit.**
