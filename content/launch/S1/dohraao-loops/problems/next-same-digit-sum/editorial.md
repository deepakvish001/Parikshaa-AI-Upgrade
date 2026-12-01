## Problem

**Hitesh runs the bus pass counter in Junagadh. Bhanuben holds pass number `n` (1 ≤ n ≤ 10^5) and wants the next pass with the same digit sum. Print the smallest number `m` that is bigger than `n` and has the same digit sum as `n`.**

```text
Input:  19
Output: 28

Input:  999
Output: 1899
```

This problem joins 2 loop ideas. The outer loop is a **search**: try `m = n + 1`, `n + 2`, and so on, and stop at the first `m` that works. The inner loop is the digit loop that adds up the digits of `m`. The new skills are to keep the 2 loops from damaging each other's variables, and to be sure, before you run it, that the search always stops and does not take too long.

## Understand The Problem

**Input.** 1 line with 1 number `n`. It is already read for you in the starter.

**Output.** 1 line with 1 number: the answer `m`.

Let us ask the careful questions first.

- What is the digit sum? Add all the digits: for 2023 it is 2 + 0 + 2 + 3 = 7. A 0 adds nothing.
- Must `m` be strictly bigger than `n`? **Yes.** `n` itself always has its own digit sum, so if we allowed `m = n`, every answer would be `n`.
- Does an answer always exist? **Yes.** Write a 0 at the end of `n`: that is `10 × n`. It has the same digits plus a 0, so the same digit sum, and it is bigger than `n`.
- How far away can the answer be? Up to `10 × n`. For `n = 10` the digit sum is 1, and the next number with digit sum 1 is 100. For the largest `n`, 10^5, the answer is 10^6.
- Does the answer have the same number of digits as `n`? **Not always.** For 999 the answer 1899 has 4 digits.

> **Note:** "Bigger than `n`" means the search starts at `n + 1`. Starting at `n` is the most common bug in search problems: the starting point matches itself.

## Coming Up With The Solution

Let us search by hand on small numbers and write the tries in tables.

**Example 1:** `n = 19` → `28`

Why this example? It is the first sample, and its search is short enough to see every try.

The digit sum of 19 is 1 + 9 = 10. Now we try the numbers after 19.

| m | Digit sum of m | Equal to 10? |
|---|---|---|
| 20 | 2 | no |
| 21 | 3 | no |
| 22 | 4 | no |
| 23 | 5 | no |
| 24 | 6 | no |
| 25 | 7 | no |
| 26 | 8 | no |
| 27 | 9 | no |
| 28 | 10 | yes |

The 9th try matches, so the answer is 28.

**Example 2:** `n = 10` → `100`

Why this example? It has the smallest digit sum, 1, and the search is long. It shows that the answer can be far away, and it makes us ask how far.

A 2-digit number starts with a digit of at least 1. So a digit sum of 1 means the first digit is 1 and the second is 0, and that is 10 itself. So none of 11 to 99 works. Then 100 has digit sum 1 + 0 + 0 = 1. The search makes 90 tries.

| Range of m | Smallest digit sum in it | Can it be 1? |
|---|---|---|
| 11 to 19 | 2 | no |
| 20 to 99 | 2 | no |
| 100 | 1 | yes |

**Example 3:** `n = 999` → `1899`

Why this example? It is the second sample. The digit sum is 27, the largest a 3-digit number can have, so no 3-digit answer exists and the answer gets 1 more digit.

From 1000 on, we need the other 3 digits to add up to 26, since the first digit is 1. The smallest such number puts the biggest digits at the end: 1 8 9 9. So the answer is 1899, after 900 tries.

**Example 4:** `n = 909` → `918`

Why this example? It has a 0 in the middle. The digit sum is 18. The tries 910, 911, …, 917 have digit sums 10 to 17, and 918 has 18. A 0 digit causes no special case: it simply adds nothing.

**What did we learn?**

1. We need the digit sum of `n` once, before the search. Call it `target`.
2. The search tries `m` from `n + 1` upwards and stops at the first `m` whose digit sum equals `target`.
3. The digit sum of each `m` needs its own digit loop, with a sum that starts at 0.

**Why does the search always stop, and how soon?** We showed above that `10 × n` always has the same digit sum as `n` and is bigger. So the search stops at `10 × n` at the latest. That means at most `10 × n − n = 9 × n` tries. For `n` up to 10^5 that is at most 9 × 10^5 tries. Each try runs a digit loop of at most 7 rounds, because every `m` is at most 10^6, which has 7 digits. So the whole search is at most about 6.3 × 10^6 small steps, which is fast even in Python.

| n | Answer | Tries |
|---|---|---|
| 19 | 28 | 9 |
| 10 | 100 | 90 |
| 999 | 1899 | 900 |
| 100000 | 1000000 | 900000 |

The last row is the worst case for our bounds: the search really does go all the way to `10 × n`.

> **Note:** Before you write a search loop like `while (true)`, find a reason why it must stop. Here the reason is `10 × n`. That one line of thinking also tells you the largest answer, so you know that a 32-bit `int` is enough.

**Observations.**

- Look at the gaps: 28 − 19 = 9, 100 − 10 = 90, 1899 − 999 = 900 and 918 − 909 = 9. They are all multiples of 9. That is no accident: a number and its digit sum always leave the same remainder when divided by 9. So 2 numbers with the same digit sum differ by a multiple of 9.
- When the last digit of `n` is not 0 and the tens digit is not 9, the answer is just `n + 9`. Adding 9 is like adding 10 and taking away 1: the tens digit goes up by 1 and the last digit goes down by 1, so the sum stays the same. 19 → 28 and 909 → 918 are examples.
- Round numbers, like 10, 50000 or 100000, have the longest searches.

### Brute force

A first, very literal plan: look at every number from `n + 1` to `10 × n`, the whole range where the answer must be, and remember the first one that matches.

```text
READ n
target ← digit sum of n
answer ← -1
FOR m FROM n + 1 TO 10 × n:
    IF answer = -1 AND digit sum of m = target THEN answer ← m
PRINT answer
```

It is correct, because the range surely contains the answer and we keep the first match. But it always walks the whole range, `9 × n` numbers, even when the answer is the very first try, as for 19. The fix is simply to stop at the first match.

**A wrong turn: starting at `n`.** If the search starts with `m ← n`, the first try is `n` itself, and its digit sum is of course `target`. The program prints `n` for every input: 19 for 19 instead of 28.

### Optimal

Search upwards and stop at the first match.

```text
READ n
target ← 0
x ← n
WHILE x > 0:
    target ← target + (x mod 10)
    x ← x div 10
m ← n + 1
LOOP FOREVER:
    s ← 0
    x ← m
    WHILE x > 0:
        s ← s + (x mod 10)
        x ← x div 10
    IF s = target THEN STOP THE LOOP
    m ← m + 1
PRINT m
```

3 small choices in it matter.

1. **Both digit loops work on a copy `x`.** The first one keeps `n` safe, the second keeps `m` safe. The digit loop always ends with its variable at 0, so it must never be the variable we still need.
2. **`s ← 0` and `x ← m` come again for every try.** Each `m` needs a fresh sum of its own digits.
3. **`m ← m + 1` comes after the check.** When the check matches, we stop before `m` changes, so `m` is the answer.

**Another wrong turn: taking the digits of `m` itself.** If the inner loop divides `m` instead of a copy, then `m` is 0 after it. `m++` makes it 1, the next try checks 1, which becomes 0 again, then 1 again. Unless the digit sum is 1, the search never moves on, and the judge says **Time limit exceeded**.

**A third wrong turn: taking the digits of `n` itself.** If the target is found by dividing `n`, then `n` is 0 afterwards and the search starts at `m = 1`. It finds the smallest number with that digit sum, which can be `n` or even smaller: for 19 it prints 19, and for 1000 it prints 1.

> **Note:** All 3 wrong turns come from one question: "where does this variable stand right now?" After a digit loop, the number you looped on is 0. Always ask which variables a loop changes, and give it a copy if you still need the value.

## Writing The Solution

Before you submit, go through this list.

- Is `target` the digit sum of a copy of `n`?
- Does the search start at `n + 1`?
- Are `s = 0` and `x = m` set inside the search loop, before the digit loop?
- Does the digit loop change only the copy `x`?
- Does the check `s == target` come before `m++`?
- Do you stop the search with `break` (or a flag) at the first match?
- Does `1` print 10, and does `100000` print 1000000?

**Is `int` enough?** Yes. The answer is at most `10 × n`, which is at most 10^6, far below 2147483647. The digit sums are at most 9 × 7 = 63.

**`break` or a flag?** Both are fine. With `break`, the loop is `while (true)` and the match ends it. With a flag, write `found = false` before the loop, loop `while (!found)`, set `found = true` at the match, and do `m++` only when there is no match. The `break` version is shorter, and the `10 × n` argument tells us that it cannot run forever.

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `n = 19`.

[[visual:next-sum-dry-run]]

| Try | m | s | s = target? |
|---|---|---|---|
| 1 | 20 | 2 | no |
| 2 | 21 | 3 | no |
| 3 | 22 | 4 | no |
| 4 | 23 | 5 | no |
| 5 | 24 | 6 | no |
| 6 | 25 | 7 | no |
| 7 | 26 | 8 | no |
| 8 | 27 | 9 | no |
| 9 | 28 | 10 | yes |

Before the search, the first digit loop turns the copy 19 into 0 and gives `target = 10`, while `n` is still 19. In try 9 the sums match, the loop stops, and the program prints 28.

For the second sample, `999`, the search makes 900 tries, from 1000 to 1899, and prints 1899.

**More tests to try by hand.**

- `1` → 10 and `2` → 11: the smallest inputs.
- `9` → 18: from 1 digit to 2.
- `10` → 100: a long search of 90 tries.
- `100000` → 1000000: the longest search, 900000 tries.

**How we checked it.** Our brute force takes the digit sums from the text of the numbers and looks at the whole range from `n + 1` to `10 × n`. It works in a different way, so it is a good independent check. We ran both on many random `n`, on round numbers, on runs of nines and on the largest `n`. They always agree.

**What is the time complexity?** The search makes at most `9 × n` tries, and each try runs a digit loop of at most 7 rounds. So it is O(gap × digits), where the gap is the distance from `n` to the answer. In the worst case, `n = 10^5`, that is about 9 × 10^5 tries and about 6.3 × 10^6 small steps. For most inputs the gap is tiny, often just 9. The brute force always makes `9 × n` tries.

**What is the space complexity?** O(1): only `n`, `target`, `m`, `x` and `s`.

**Common mistakes.**

- Starting the search at `n`, so `n` itself is printed.
- Taking the digits of `m` itself, so the search gets stuck.
- Taking the digits of `n` itself, so the search starts at 1.
- Setting `s = 0` only once, before the search.
- Doing `m++` before the check, so the printed value is 1 too big.
- Writing `while (true)` without first checking that the loop must end.

> **Note:** For a quick self-test, run `19`, `10`, `999` and `100000`. They cover a short search, a long one, an answer with 1 more digit, and the worst case for time.

**Interesting observations.**

- Since the gap is always a multiple of 9, the search could try only `n + 9`, `n + 18`, `n + 27`, and so on, and do 9 times less work. Our simple search is fast enough, so we keep it, but this is a nice speed-up to remember.
- For a round number, a digit `d` followed by `k` zeros, the answer is a 1, then `k` zeros, then the digit `d − 1`. So 50000 gives 100004, 90 gives 108, and 10 gives 100.

**Related problems.** `sum-of-digits-big` adds the digits of one big number with the same digit loop. `lucky-ticket-next` is another "find the next number that matches" search with a digit loop inside. `happy-number-steps` is a loop that runs until a stop value appears, with a fresh digit sum in every round.

**Interview follow-up.** What if `n` could be 10^18? Then even trying only every 9th number could be too slow. You would build the answer from the digits instead: from the right, find the first digit that can go up by 1 while the digits to its right still carry the rest of the sum, raise it, and fill the digits to its right with the smallest arrangement of that rest. That needs only about 20 small steps, but it takes care to get right, and our slow search is a perfect checker for it.

**To find the next number with the same digit sum, compute the target on a copy of `n`, try `m` from `n + 1` upwards, add the digits of a copy of `m` into a fresh sum, and stop at the first match: `10 × n` always matches, so the search always ends.**
