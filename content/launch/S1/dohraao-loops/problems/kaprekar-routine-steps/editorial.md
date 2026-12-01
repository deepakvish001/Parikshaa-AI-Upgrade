## Problem

**Shahana in Malappuram shows a trick at the school fair. A visitor writes a 4-digit number `n` (1000 ≤ n ≤ 9999) whose digits are not all the same. In one step, `big` is the 4 digits from the largest to the smallest, `small` is the same digits from the smallest to the largest, and the new `n` is `big − small`. Every value is treated as 4 digits, with leading zeros. Print the number of steps until `n` becomes 6174.**

```text
Input:  3524
Output: 3

Input:  2111
Output: 5
```

This problem joins 2 loop ideas. The outer loop runs **until** a stop value appears, here 6174, and counts its rounds. Inside each round we need the digits of `n` in order, and we have no arrays to sort them. So we use the digit loop in a new way: we count how often each digit appears, and then we build `big` and `small` from those counts. The one new detail is that the digit loop must run exactly 4 times, not "while the number is above 0", because the zeros at the front are real digits here.

## Understand The Problem

**Input.** 1 line with 1 number `n`. It is already read for you in the starter.

**Output.** 1 line with 1 number: the count of steps.

Let us ask the careful questions first.

- What is one step? Put the 4 digits in falling order to get `big`, in rising order to get `small`, and subtract. For 3524 that is 5432 − 2345 = 3087.
- Can `n` drop below 1000 during the game? **Yes.** 2111 gives 2111 − 1112 = 999. We must then think of it as 0999, with digits 0, 9, 9 and 9.
- What happens to a 0 digit? In `big` it goes last, and in `small` it goes first. For 0999, `big` is 9990 and `small` is 0999, which as a number is just 999.
- Why are numbers like 5555 not allowed? Their `big` and `small` are equal, so the difference is 0, and 0000 stays 0 forever. The trick does not work for them.
- Can `n` already be 6174? **Yes.** Then no step is needed and the answer is 0.
- How big do the values get? `big` is at most 9999, so every value fits easily in a 32-bit `int`.

> **Note:** "4 digits" is the heart of this problem. The number 999 has 3 digits in normal life, but in this game it has 4: 0, 9, 9 and 9. Any loop that takes the digits must run exactly 4 rounds.

## Coming Up With The Solution

Let us play the trick by hand and write each step in a table.

**Example 1:** `n = 3524` → `3`

Why this example? It is the first sample, it has 4 different digits, and it reaches 6174 quickly.

| Step | n | big | small | big − small |
|---|---|---|---|---|
| 1 | 3524 | 5432 | 2345 | 3087 |
| 2 | 3087 | 8730 | 0378 | 8352 |
| 3 | 8352 | 8532 | 2358 | 6174 |

After step 3 the value is 6174, so the answer is 3. Already in step 2 we meet a 0: it goes to the end of `big` and to the front of `small`.

**Example 2:** `n = 2111` → `5`

Why this example? It is the second sample, and its first step drops below 1000. If we forget the leading zero here, everything after it goes wrong.

| Step | n | big | small | big − small |
|---|---|---|---|---|
| 1 | 2111 | 2111 | 1112 | 0999 |
| 2 | 0999 | 9990 | 0999 | 8991 |
| 3 | 8991 | 9981 | 1899 | 8082 |
| 4 | 8082 | 8820 | 0288 | 8532 |
| 5 | 8532 | 8532 | 2358 | 6174 |

If step 2 used only the 3 digits 9, 9 and 9, then `big` and `small` would both be 999, the difference would be 0, and the game would be stuck at 0.

**Example 3:** `n = 6174` → `0`, and `n = 7641` → `1`

Why this example? 6174 needs no step, so our loop must check the stop rule **before** each step and be able to run 0 times. 7641 has the same digits as 6174 and reaches it in 1 step: 7641 − 1467 = 6174. If we start from 6174 and make a step anyway, we get 6174 again, which is why a loop that steps first prints 1 instead of 0.

**Example 4:** building `big` and `small` for `n = 3087` without an array

Why this example? It shows the counting method on a number with a 0, the case that needs care.

We go through the digits `d` from 9 down to 0. For each `d` we count how many of the 4 digits of 3087 equal `d`, and we append `d` that many times.

| d | How many digits equal d | big after |
|---|---|---|
| 9 | 0 | 0 |
| 8 | 1 | 8 |
| 7 | 1 | 87 |
| 6, 5, 4 | 0 | 87 |
| 3 | 1 | 873 |
| 2, 1 | 0 | 873 |
| 0 | 1 | 8730 |

To count, we take a copy `m = 3087` and look at its last digit 4 times: 7, 8, 0, 3. Each time we compare it with `d` and then drop it with `m / 10`. To append, we use `big = big * 10 + d`, the same "add a digit at the right end" step that reverses a number.

For `small` we go through `d` from 0 up to 9. The 0 is appended first: `small = 0 * 10 + 0 = 0`. Then 3, 7 and 8 give 3, 37 and 378. So `small` is 378, which is 0378 as 4 digits. The leading zero did its job without any special code: it simply made `small` smaller.

**What did we learn?**

1. The outer loop runs while `n` is not 6174 and counts its rounds.
2. Each round counts each digit `d` with a loop of exactly 4 rounds, so zeros at the front are counted too.
3. `big` uses `d` from 9 down to 0; `small` uses `d` from 0 up to 9; both append with `x * 10 + d`.

> **Note:** Notice the 3 levels: the steps of the game, then the 10 digits `d`, then the 4 places of `n`. That sounds like a lot, but each level is a loop you already know. Write and test them from the inside out: first the 4-round count for one `d`, then `big` for one `n`, then the whole game.

**Observations.**

- `small` is always `big` with its 4 digits in reverse order. For 8730 that is 0378.
- `big − small` is always a multiple of 9, because `big` and `small` have the same digit sum. 3087, 8352 and 6174 are all multiples of 9.
- Every allowed start reaches 6174 in at most 7 steps. Here is how many of the 8991 allowed starts need each count:

| Steps | Starts |
|---|---|
| 0 | 1 |
| 1 | 356 |
| 2 | 519 |
| 3 | 2124 |
| 4 | 1124 |
| 5 | 1379 |
| 6 | 1508 |
| 7 | 1980 |

### Brute force

Here is a slow but very literal way to find `big`: it is the largest 4-digit value, leading zeros allowed, that uses exactly the same digits as `n`. So try every value from 9999 down to 0, and stop at the first one with the same digits. "Same digits" means that for every `d` from 0 to 9, the count of `d` among the 4 digits is the same in both numbers.

```text
FUNCTION same digits (a, b):
    FOR d FROM 0 TO 9:
        count d among the 4 digits of a, and among the 4 digits of b
        IF the counts differ THEN answer false
    answer true

READ n
steps ← 0
WHILE n ≠ 6174:
    big ← 9999
    WHILE NOT same digits (big, n): big ← big − 1
    small ← 0
    WHILE NOT same digits (small, n): small ← small + 1
    n ← big − small
    steps ← steps + 1
PRINT steps
```

It is correct: the first match going down is the largest arrangement, and the first match going up is the smallest. But one search can try thousands of values, and each try runs 10 counts of 4 rounds. With up to 7 steps that is millions of operations for one small answer. It also shows us the better idea: the counts of the digits are all we need, so we can build `big` and `small` straight from them instead of searching.

**A wrong turn: counting digits with `while (m > 0)`.** This is the digit loop from earlier chapters, and it feels natural. But for 0999 the copy `m` is 999, and the loop stops after 3 rounds. The 0 is never counted, so `big` and `small` are both 999 and the next value is 0. From 0 the loop gives 0 again and again: the program never reaches 6174 and the judge says **Time limit exceeded**. The fix is a loop of exactly 4 rounds.

### Optimal

Build `big` and `small` from the digit counts.

```text
READ n
steps ← 0
WHILE n ≠ 6174:
    big ← 0
    FOR d FROM 9 DOWN TO 0:
        c ← 0
        m ← n
        REPEAT 4 TIMES:
            IF m mod 10 = d THEN c ← c + 1
            m ← m div 10
        REPEAT c TIMES: big ← big × 10 + d
    small ← 0
    FOR d FROM 0 UP TO 9:
        (count c the same way)
        REPEAT c TIMES: small ← small × 10 + d
    n ← big − small
    steps ← steps + 1
PRINT steps
```

3 small choices in it matter.

1. **`c ← 0` and `m ← n` come again for every `d`.** Each digit needs its own count and a fresh copy, because the 4-round loop destroys `m`.
2. **The count loop runs 4 rounds, not `while m > 0`.** That is what keeps the zeros at the front.
3. **The step is counted after it is made.** The check `n ≠ 6174` comes at the top, so 6174 gives 0, and each finished step adds exactly 1.

**Another wrong turn: stopping one step early.** Some learners work out the next value and stop as soon as it is 6174: "if `big − small` is 6174, break". But then the step that produced 6174 is never counted. For 3524 that prints 2 instead of 3. The step that reaches 6174 is a real step.

**A third wrong turn: `do-while`.** A `do-while` loop makes 1 step before it checks anything. For every start except 6174 that gives the right count, but 6174 itself gives 1, because 7641 − 1467 is 6174 again. Only a test with `n = 6174` catches this.

> **Note:** For a loop with a counter, ask 2 questions. Can it run 0 times when it should? Is the last round counted? Here `6174` answers the first question and `7641`, with answer 1, answers the second.

## Writing The Solution

Before you submit, go through this list.

- Is the outer loop `while (n != 6174)`, with the check at the top?
- Is the count loop exactly 4 rounds, and not `while (m > 0)`?
- Are `c = 0` and `m = n` set again for every `d`?
- Does `big` use `d` from 9 down to 0, and `small` use `d` from 0 up to 9?
- Are `big = 0` and `small = 0` set again in every step?
- Do `n = big - small` and `steps++` come after both are built?
- Does `6174` print 0, and `2111` print 5?

**Is `int` enough?** Yes. `big` is at most 9999, `small` is at most `big`, and the difference is between 0 and 9999. The count is at most 7.

**Read your code aloud for 0999.** "The copy is 999. Round 1: last digit 9. Round 2: 9. Round 3: 9. Round 4: the copy is 0, and its last digit is 0." If your loop has no round 4, the 0 is lost. In the 4-round loop, `0 % 10` is 0 and `0 / 10` is 0, so the extra round is safe and counts the leading zero.

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `n = 3524`.

[[visual:kaprekar-dry-run]]

| Round of the outer loop | n before | big | small | n after | steps |
|---|---|---|---|---|---|
| 1 | 3524 | 5432 | 2345 | 3087 | 1 |
| 2 | 3087 | 8730 | 378 | 8352 | 2 |
| 3 | 8352 | 8532 | 2358 | 6174 | 3 |

After round 3 the check `n != 6174` fails, so the loop stops and the program prints 3. In round 2, `small` is stored as 378, the number that 0378 means.

For the second sample, `2111`, the table has 5 rounds. In round 2 the count loop sees the digits 9, 9, 9 and then 0, so `big` is 9990 and `small` is 999, and the game goes on to 8991.

**More tests to try by hand.**

- `6174` → 0: the loop runs 0 times.
- `7641` and `1467` → 1: one step each.
- `1000` → 5: 1000 − 0001 = 999 needs the leading zeros at once.
- `9831` → 7: one of the longest walks.

**How we checked it.** Our brute force writes `n` as 4 characters with leading zeros, sorts the characters, and reads them both ways. It never uses `% 10`, so it is a good independent check. We ran it against the fast code on random starts, on starts with 3 equal digits, on starts with zeros, and on every edge case above. They always agree.

**What is the time complexity?** There are at most 7 steps. In each step, `big` and `small` each go through 10 digits, and each digit needs a count of 4 rounds, so a step is about 2 × 10 × 4 = 80 small operations, plus at most 8 appends. In total that is about 7 × 80 = 560 operations: O(steps × 80). The search brute force can need millions.

**What is the space complexity?** O(1): only `n`, `big`, `small`, `d`, `c`, `m` and `steps`. No array is needed.

**Common mistakes.**

- Counting the digits with `while (m > 0)`, which loses the leading zeros.
- Stopping when the next value is 6174, so the last step is not counted.
- Using `do-while`, so 6174 prints 1.
- Setting `c = 0` or `m = n` only once, outside the loop over `d`.
- Forgetting to reset `big` and `small` in every step.
- Building `small` from 9 down to 0 by mistake, which makes `small` equal to `big`.

> **Note:** For a quick self-test, run `6174`, `7641`, `2111` and `1000`. They test the 0-step case, the last-step count, and the leading zero in 2 different ways.

**Interesting observations.**

- With 3 digits the same game ends at 495: for example 532 − 235 = 297, 972 − 279 = 693, 963 − 369 = 594 and 954 − 459 = 495.
- Starts with the same digits, like 3524, 2345 and 5432, always give the same first difference, 3087. From then on their games are the same, so they need the same number of steps. Only 6174 itself, with 0 steps, differs from 7641 and 1467.

**Related problems.** `happy-number-steps` is another game that repeats a digit step until a stop value appears. `largest-and-smallest-digit` takes the digits of a number one by one and compares them. `count-a-digit` counts how often one digit appears, the same inner loop we used here.

**Interview follow-up.** What if the starts with 4 equal digits were allowed? Then `big − small` is 0 at once, and our loop would never stop. A safe program would also stop when `n` becomes 0, and print a special answer for it. A good habit is to ask, for every `while` loop, which inputs could keep it running forever.

**To count the steps to 6174, loop while `n` is not 6174, build `big` with `d` from 9 down to 0 and `small` with `d` from 0 up to 9 using a 4-round digit count, and add 1 after each finished step.**
