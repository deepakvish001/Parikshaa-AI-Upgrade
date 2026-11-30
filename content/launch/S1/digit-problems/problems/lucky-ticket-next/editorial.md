## Problem

**Bus tickets have 6-digit numbers from 000000 to 999999. A ticket is lucky when the sum of its first 3 digits equals the sum of its last 3 digits. Read `n`, the next ticket, as an ordinary number. Print the first lucky ticket at or after `n`, as exactly 6 digits with leading zeros.**

```text
Input:  123401
Output: 123402
```

This problem joins 4 ideas from this module. First, a number can be cut into 2 parts with `/ 1000` and `% 1000`. Second, the digit loop adds the digits of each part. Third, a search tries `n`, `n + 1`, `n + 2`, … and stops at the first ticket that passes. Fourth, the answer is printed in a fixed width with zeros on the left. None of these is hard alone. The challenge is to keep all 4 right at the same time, especially for small numbers like 5, which are really tickets like 000005.

## Understand The Problem

**Input.** One whole number `n` from 0 to 999999. The starter has read it.

- How is a ticket like 000042 given? As the plain number 42. The input has no leading zeros, but the ticket still has 6 digits: 0, 0, 0, 0, 4, 2.
- Does `n` itself count? **Yes.** "At or after `n`" means `n` is the first ticket to try. If it is lucky, it is the answer.
- Can there be no lucky ticket? **No.** 999999 is lucky, because 9 + 9 + 9 = 27 on both sides. Whatever `n` is, the search reaches 999999 at the latest. So there is no "none" case to print.
- Do we need 64 bits? **No.** Every number is at most 999999, far below 2^31 − 1.

**Output.** Exactly 6 digits. The ticket 1001 must be printed as `001001`, not `1001`. The judge compares the text, so a missing zero is a wrong answer.

**The 2 halves.** Write the ticket as 6 digits: `abcdef`. The first half is `abc`, the second half is `def`.

- `m / 1000` drops the last 3 digits, so it gives `abc` as a number. For 123402 it is 123. For 002011 (that is, 2011) it is 2.
- `m % 1000` keeps the last 3 digits, so it gives `def` as a number. For 123402 it is 402. For 002011 it is 11.

Now look at the case 002011. The first half is really `002`, but `m / 1000` gives the number 2. Is that a problem? No. The digit sum of `002` is 0 + 0 + 2 = 2, and the digit sum of the number 2 is also 2. Leading zeros add 0 to a sum, so they never change it. The same is true for the second half: `011` and 11 both have digit sum 2.

> **Note:** `m / 1000` and `m % 1000` always give the 2 halves of the 6-digit ticket, even when `m` is written with fewer digits. The missing leading zeros would only add 0 to the sums, so the digit loop on the plain numbers gives the right sums.

## Coming Up With The Solution

Let us run the search by hand on a few tickets. For each try we write the 2 halves and their digit sums.

**Example 1:** `123401` → `123402`

Why this example? It is the first sample and the most common kind of search: only a few tries. Ticket 123401 has halves 123 and 401, with sums 6 and 5. Not lucky. Ticket 123402 has halves 123 and 402, with sums 6 and 6. Lucky. The search stops after 2 tries.

**Example 2:** `5` → `001001`

Why this example? It is the second sample, and it is full of traps. The ticket is 000005. Its first half is 000, with sum 0. For the ticket to be lucky, the second half would also need sum 0, and only 000 has sum 0. But 000 is below 005. So every ticket from 000005 to 000999 fails: 995 tries in a row. Then 001000 has sums 1 and 0, so it fails too. Then 001001 has sums 1 and 1, and it is lucky. The answer must be printed with its leading zeros: `001001`.

**Example 3:** `2011` → `002011`

Why this example? `n` itself is lucky, so the answer is `n`. The ticket is 002011: halves 002 and 011, sums 2 and 2. A search that starts at `n + 1` would skip it. This example also catches the "written digits" mistake that we look at below.

**Example 4:** `999000` → `999999`

Why this example? It is one of the longest searches. The first half 999 has sum 27, the biggest sum possible. The only second half with sum 27 is 999. So the search must walk all the way from 999000 to 999999: 1000 tries.

**Observations.**

- Inside one block of 1000 tickets, the first half stays the same. For tickets 123000 to 123999 it is always 123. Only the second half changes, from 000 to 999.
- The second halves 000 to 999 have every sum from 0 (only 000) to 27 (only 999). So every block contains at least one lucky ticket: the first half has some sum from 0 to 27, and some second half has that same sum.
- That gives a simple bound. The search finishes either inside the block where it starts, or inside the next block. So it never needs more than about 2000 tries.
- The real worst case is even smaller. If you run the search from every start, 0 to 999999, the longest one is 1001 tries: from 998999 to 999999, and also from 1 to 1001. You do not need to know this to solve the problem. Even 10^6 tries would be fast.
- In total there are 55252 lucky tickets among the 10^6 numbers, so about 1 in 18 tickets is lucky.

> **Note:** Before you write a search, ask 2 questions. Does it always end? Here yes, because 999999 is lucky. How long can it run? Here at most about 1000 tries, and each try is only about 6 digit steps, so the program is very fast.

### Brute force

The most direct idea is to treat each ticket as text:

```text
FOR m FROM n TO 999999:
    s ← m written as 6 characters, with leading zeros
    IF (s[0] + s[1] + s[2]) == (s[3] + s[4] + s[5]):
        PRINT s
        stop
```

In Python, `str(m).zfill(6)` gives the 6 characters, and `int(c)` turns each character into a digit. This version is easy to trust, because it looks at the ticket exactly as Savio sees it, zeros and all. Our test tool uses it to check the reference. But it uses strings and a `break`-like stop, which this chapter does not use, and it does not train the `/` and `%` split that the lesson teaches. So we write the same search with numbers only.

### Optimal

The optimal solution does the same search, but finds the halves and their sums with arithmetic:

```text
READ n
m ← n
found ← false
WHILE NOT found:
    left ← m / 1000
    right ← m % 1000
    sl ← digit sum of left       (digit loop)
    sr ← digit sum of right      (digit loop)
    IF sl == sr: found ← true
    ELSE: m ← m + 1
PRINT m with width 6, filled with zeros
```

The digit sum is the loop from the lesson:

```text
sum ← 0
t ← part
WHILE t > 0:
    sum ← sum + t % 10
    t ← t / 10
```

For a part that is 0, the loop does not run and the sum stays 0, which is right: the half `000` has sum 0. So the halves 000 and 0 need no special case.

We stop with a `found` flag, because this chapter has no `break`. When the check passes, `found` becomes true and `m` is not changed, so after the loop `m` is the lucky ticket. When the check fails, `m` moves on by 1.

**A wrong turn: printing `m` as a plain number.** The search can be perfect, but if the last line is `print(m)`, the ticket 001001 appears as `1001`. For every answer of 100000 or more the output is right, so tests with big numbers pass. Sample 2 catches it at once. The fix is to print with a width of 6 and zeros: `%06d` in C and Java, `f"{m:06d}"` in Python.

**Another wrong turn: "the first 3 digits" of the written number.** Some people think of the number as it is written, without the leading zeros. For 2011 they take "the first 3 digits" as 2, 0, 1 and "the last 3" as 0, 1, 1. Those overlap, and they are not the ticket's halves. The ticket is 002011, with halves 002 and 011. The written-digits idea says 3 and 2, not lucky, and walks on past a lucky ticket. For a number with 3 digits or fewer it is worse: the "first 3" and "last 3" are the same digits, so every such number looks lucky. For `300` it would print 000300, but the ticket 000300 has sums 0 and 3. The cure is simple: always split with `/ 1000` and `% 1000`. That split does not care how many digits the number has when it is written.

**One more trap: starting after `n`.** The word "after" can tempt you to start at `n + 1`. The problem says "at or after `n`", so `n` itself is the first try. For `0` the right answer is `000000`, which is lucky (0 and 0). Starting at 1 gives `001001`.

> **Note:** The halves of a 6-digit ticket are `m / 1000` and `m % 1000`, always. Do not count the written digits of `m` to decide where the halves are: the ticket has 6 digits even when the number has fewer.

## Writing The Solution

Check these before you submit:

- Does the search start at `m = n`, not `n + 1`?
- Are the halves `m / 1000` and `m % 1000`?
- Does each digit sum start at 0 and use a copy `t`, so that `left` and `right` stay unchanged?
- Is the sum of a half that is 0 equal to 0? (The loop does not run, so yes.)
- Does `m` grow only when the check fails?
- Is the answer printed with exactly 6 digits and leading zeros?
- Is the answer printed once, after the loop?

[[code-tabs]]

How each language prints 6 digits with zeros:

- C and Java: `printf("%06d\n", m)` and `System.out.printf("%06d%n", m)`. The `0` means "fill with zeros", and the `6` is the width.
- C++: `cout << setw(6) << setfill('0') << m`, with `#include <iomanip>`. `setw` lasts for one value only; `setfill` stays, but we print only one number.
- Python: `print(f"{m:06d}")`.
- JavaScript: `String(m).padStart(6, "0")`, and `Math.floor` for the integer division.

## Testing / Reflection

Let us dry-run the code on the first sample, `123401`.

[[visual:lucky-ticket-dry-run]]

| Try | m | left | right | sl | sr | lucky? |
|---|---|---|---|---|---|---|
| 1 | 123401 | 123 | 401 | 6 | 5 | no |
| 2 | 123402 | 123 | 402 | 6 | 6 | yes |

After try 2, `found` is true, and the loop stops. The program prints `123402`, which already has 6 digits.

Now the second sample, `5`, in short. The first half is 0 for every try up to 999, so `sl` is 0 each time, while `sr` is the digit sum of 5, 6, 7, …, 999, which is never 0. At `m` = 1000 the halves are 1 and 0, with sums 1 and 0. At `m` = 1001 the halves are 1 and 1, with sums 1 and 1: lucky. The loop stops, and `%06d` prints `001001`.

**What is the time complexity?** Each try does 2 digit loops of at most 3 rounds each, so about 6 steps. The number of tries `g` is at most 1001. So the time is O(g), at most a few thousand steps. Even if you did not know that bound and allowed the full 10^6 tickets, that would be about 6 × 10^6 steps, still well under a second. **Space** is O(1): a few whole numbers.

**Interesting observations.**

- Every block of 1000 tickets has a lucky ticket, because the second halves cover all sums from 0 to 27. That is why the search is short.
- The most common sum is 13 or 14. There are 75 second halves with sum 13 and 75 with sum 14, but only 1 with sum 0 and 1 with sum 27. So searches from a first half like 000 or 999 are the long ones.
- The count of all lucky tickets is the sum, over all s from 0 to 27, of (how many halves have sum s) squared. That gives 55252.
- A ticket and its "mirror" (swap the halves) are lucky together: 123402 is lucky, and so is 402123.

**Common mistakes.**

- Printing without leading zeros, so 001001 becomes 1001.
- Taking the halves from the written digits of `m` instead of `m / 1000` and `m % 1000`.
- Starting the search at `n + 1`, so a lucky `n` is skipped.
- Running the digit loop on `left` itself, then using `left` again: it is 0 by then. Use a copy.
- Forgetting to reset a sum to 0 for each new ticket, so old digits pile up.
- Moving `m` on even after a match, so the answer is 1 too big.
- Adding a "none" output: it can never happen here, because 999999 is lucky.

> **Note:** When an answer must be printed in a fixed form, like 6 digits, test the smallest inputs. Small numbers are where leading zeros appear, and where most format bugs hide.

**Related problems.** `next-palindrome-number` is the same kind of search forward with a digit test, but the test there is a reverse. `ones-in-binary-total` runs a digit loop in base 2 for every number from 1 to `n`, and adds up the results instead of stopping at the first match.

**Interview follow-up.** How many lucky tickets are there in total, without testing all 10^6 of them? Hint: first count how many 3-digit halves have each sum from 0 to 27, using one loop over 000 to 999. Then a ticket is lucky when both halves have the same sum, so add up the squares of those counts.

**Split each ticket with `m / 1000` and `m % 1000`, compare the digit sums of the halves, start the search at `n` itself, and print the answer as exactly 6 digits with `%06d`.**
