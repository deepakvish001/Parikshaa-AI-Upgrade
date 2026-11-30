## Problem

**Gagan's class in Hisar plays the digit square game. A student says a whole number `n` (1 ≤ n ≤ 10^9). In one step, `n` is replaced by the sum of the squares of its digits. If the number becomes 1, the start is happy. Otherwise the number falls into the loop 4 → 16 → 37 → 58 → 89 → 145 → 42 → 20 → 4, and the start is sad. Print `HAPPY` and the steps until 1 first appears, or `SAD` and the steps until 4 first appears.**

```text
Input:  7
Output: HAPPY 5

Input:  999999999
Output: SAD 12
```

This problem joins 2 loop ideas you already know. The first is the digit loop: `while (m > 0)`, take `m % 10`, then `m / 10`. The second is a loop that runs **until** something happens, when you do not know in advance how many rounds it needs. The new skill is to put one inside the other and still keep each loop clean: the inner loop must start fresh every time, and the outer loop must stop at the right moment, not one step early, not one step late, and not never.

## Understand The Problem

**Input.** 1 line with 1 number `n`. It is already read for you in the starter.

**Output.** 1 line: a word, a space and a number, like `HAPPY 5` or `SAD 12`.

Before any code, let us ask the careful questions.

- What is one step? Take every digit `d` of `n`, square it, and add the squares. For 130 that is 1 + 9 + 0 = 10. A digit 0 adds nothing.
- Can `n` already be 1? **Yes.** Then it is happy, and no step is needed: `HAPPY 0`.
- Can `n` already be 4? **Yes.** Then it is sad with 0 steps: `SAD 0`.
- Can a sad number reach 1 later? **No.** Once a number is in the loop of 8 numbers, it goes round and round that loop forever. 1 is not in it.
- Does a sad number always pass through 4? **Yes.** The loop has 8 numbers, and 4 is one of them. A sad number may join the loop at 16 or at 89, but going round it, it must reach 4 within 7 more steps.
- How big can the numbers get? The start can be 10^9. But after one step, a number with at most 10 digits gives at most 9 × 81 = 729 (for 999999999), because 1000000000 gives just 1. So every value fits in a 32-bit `int`.

> **Note:** We count **steps**, that is, arrows, not numbers. The chain 7 → 49 → 97 → 130 → 10 → 1 has 6 numbers but only 5 arrows. The answer is 5.

## Coming Up With The Solution

Let us play the game by hand on small starts and write what we see in tables.

**Example 1:** `n = 7` → `HAPPY 5`

Why this example? It is the first sample, it is happy, and its chain is short enough to check every digit by hand.

| Step | Number | Squares of its digits | Sum |
|---|---|---|---|
| 1 | 7 | 49 | 49 |
| 2 | 49 | 16 + 81 | 97 |
| 3 | 97 | 81 + 49 | 130 |
| 4 | 130 | 1 + 9 + 0 | 10 |
| 5 | 10 | 1 + 0 | 1 |

After step 5 the number is 1, so we stop. The count is 5.

**Example 2:** `n = 2` → `SAD 1`

Why this example? It is the smallest sad start. The very first step gives 2 × 2 = 4. If we kept going, we would see 4 → 16 → 37 → 58 → 89 → 145 → 42 → 20 → 4 → 16 → … again and again. The number 1 never comes. A loop that waits only for 1 would run forever here.

**Example 3:** `n = 1` and `n = 4` → `HAPPY 0` and `SAD 0`

Why this example? Nothing has to happen. Our loop must check the stop rule **before** it makes a step, so that it can run 0 times. If the check came after the first step, `n = 1` would make a step to 1 again and print `HAPPY 1`, which is wrong.

**Example 4:** `n = 999999999` → `SAD 12`

Why this example? It is the second sample, the biggest digit sum, and the chain joins the loop at 16, not at 4. So it shows why we must keep going until 4 itself appears.

| Step | Number after the step |
|---|---|
| 1 | 729 |
| 2 | 134 |
| 3 | 26 |
| 4 | 40 |
| 5 | 16 |
| 6 | 37 |
| 7 | 58 |
| 8 | 89 |
| 9 | 145 |
| 10 | 42 |
| 11 | 20 |
| 12 | 4 |

At step 5 the number is 16, which is already in the loop. But the problem asks for the steps until 4 first appears, so we do 7 more steps and stop at step 12.

**What did we learn from the examples?**

1. Each step is a small digit loop: it needs its own sum that starts at 0.
2. The big loop runs until the number is 1 or 4. These are the only 2 stop values we need.
3. The check comes before each step, so the starts 1 and 4 give 0.

**Why does the game always end at 1 or 4?** The statement tells us so, but it is worth seeing why big numbers cannot run away. Compare a number with the largest sum of squares that a number of the same length can give.

| Digits | Smallest such number | Largest sum of squares |
|---|---|---|
| 1 | 1 | 81 |
| 2 | 10 | 162 |
| 3 | 100 | 243 |
| 4 | 1000 | 324 |
| 10 | 1000000000 | 810 |

From 4 digits on, the largest possible sum is smaller than the smallest number of that length. So a number with 4 or more digits always shrinks in one step. A number below 1000 gives at most 9 × 81 = 243 for 999, so it stays below 1000. That means the chain soon lives among the numbers 1 to 999 and stays there. There are only 999 such numbers, so after at most 999 more steps some number must come back, and from then on the chain repeats. People have checked all of 1 to 999 by computer: every chain ends either at 1, which repeats itself, or in the loop of 8 numbers that contains 4. No third loop exists. That is why the 2 stop values 1 and 4 are enough.

> **Note:** You do not have to prove the "only 2 endings" part yourself; the statement gives it. But the table above is a useful habit: before you write `while (...)`, ask "can this loop run forever?" and find a reason why it cannot.

**Observations.**

- The order of the digits does not matter: 13 and 31 both give 1 + 9 = 10.
- Zeros do not matter: 130, 103 and 13 all give 10.
- Every power of 10, like 10, 100 or 10^9, is happy in exactly 1 step.
- The count is always small. For every `n` up to 10^9 it is at most 16, for example for 15999.

### Brute force

A beginner who does not trust the stop rule can do this: make a fixed, large number of steps, say 1000, and remember the first step at which the number is 1 or 4.

```text
READ n
found ← -1
IF n = 1 OR n = 4 THEN found ← 0
FOR step FROM 1 TO 1000:
    n ← sum of the squares of the digits of n
    IF found = -1 AND (n = 1 OR n = 4) THEN
        found ← step
        remember the word: HAPPY if n = 1, else SAD
PRINT the word and found
```

It is correct, because every chain reaches 1 or 4 in at most 16 steps, far below 1000. After that the loop keeps working for nothing: once the number is 1 it stays 1, and once it is 4 it goes round the loop. Our brute takes the digits from the text of the number, a different way from `% 10`, so it is a good independent checker for small tests.

Its weakness is that the number 1000 is a guess. If the steps could be more than 1000, it would print a wrong answer and we would not notice. The optimal way stops exactly when the answer is known, so it needs no guess.

**A wrong turn: stopping only at 1.** The first idea of many learners is:

```text
WHILE n ≠ 1:
    n ← sum of the squares of the digits of n
    steps ← steps + 1
```

It works for 7. But for 2 the number goes 4, 16, 37, …, 20, 4, 16, … and never becomes 1. The loop never ends, and the judge says **Time limit exceeded**. The fix is to stop at 4 as well.

### Optimal

Run the outer loop while the number is neither 1 nor 4. Inside, run a digit loop on a copy of the number.

```text
READ n
steps ← 0
WHILE n ≠ 1 AND n ≠ 4:
    s ← 0
    m ← n
    WHILE m > 0:
        d ← m mod 10
        s ← s + d × d
        m ← m div 10
    n ← s
    steps ← steps + 1
IF n = 1 THEN PRINT "HAPPY", steps
ELSE PRINT "SAD", steps
```

Look at 3 small choices in it.

1. **`s ← 0` is inside the outer loop.** Each step needs a new sum. If `s` is set to 0 only once, before the outer loop, step 2 adds the squares of 49 to the old 49 and gives 146 instead of 97. The numbers then only grow, never reach 1 or 4, and the loop never stops.
2. **The digit loop works on a copy `m`.** It destroys `m` down to 0. Here `n` gets the new value right after, so using `n` itself would also work. But the copy keeps `n` whole for the whole step, which makes the trace easy to read and lets you print or check `n` later without surprises.
3. **`steps ← 0`, not 1.** The count is the number of arrows. Before any step there are 0 arrows.

> **Note:** The condition is `n ≠ 1 AND n ≠ 4`. Many learners write OR here. But "n is not 1 or n is not 4" is true for every number, even for 1 (1 is not 4) and for 4 (4 is not 1), so that loop never stops. To stop at either value, both "not equal" checks must hold to keep going.

**Another wrong turn: counting from 1.** If `steps` starts at 1, as if the starting number were a step, every answer is 1 too big: `HAPPY 6` for 7, and `HAPPY 1` for 1. The samples catch this at once.

## Writing The Solution

Before you submit, go through this list.

- Is the outer condition `n != 1 && n != 4`, with AND?
- Is `s = 0` written inside the outer loop, just before the digit loop?
- Does the digit loop add `d * d`, the square, on a copy `m`?
- Do `n = s` and `steps++` come after the digit loop ends, not inside it?
- Does `steps` start at 0?
- Do `1` and `4` print `HAPPY 0` and `SAD 0`?
- Are the words in capitals, with 1 space before the number?

**Why is `int` enough?** The start is at most 10^9, which is below 2147483647, the largest 32-bit `int`. After the first step every value is at most 729. The sum `s` of one step is at most 10 × 81 = 810. Nothing comes close to the limit, so `int` is safe in every language, and JavaScript `Number` is exact here.

**Where exactly does each line go?** A good test is to read your code aloud as the steps of Example 1. "Is 7 equal to 1 or 4? No. Start a sum at 0. Take the copy 7: digit 7, add 49, the copy is 0, the digit loop ends. The number is now 49. That was 1 step." If your code makes you say anything else, such as "add 49 to the old sum", you have found the bug.

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `n = 7`.

[[visual:happy-dry-run]]

| Pass of the outer loop | n before | s after the digit loop | n after | steps |
|---|---|---|---|---|
| 1 | 7 | 49 | 49 | 1 |
| 2 | 49 | 97 | 97 | 2 |
| 3 | 97 | 130 | 130 | 3 |
| 4 | 130 | 10 | 10 | 4 |
| 5 | 10 | 1 | 1 | 5 |

After pass 5 the check `n != 1` fails, so the loop stops and the program prints `HAPPY 5`. Look at pass 4: the digit loop sees 3 digits, 0, 3 and 1, from the right. The 0 adds nothing, and the loop still ends because the copy reaches 0 after the third digit.

For the second sample, the table would have 12 rows. The 5th row ends with 16, which is in the loop, and the 12th ends with 4. Then the check `n != 4` fails and the program prints `SAD 12`.

**More tests to try by hand.**

- `1` → `HAPPY 0` and `4` → `SAD 0`: the loop runs 0 times.
- `10` → `HAPPY 1`: one step, 1 + 0 = 1.
- `16` → `SAD 7`: it starts inside the loop, but not at 4, so it needs 7 steps.
- `1000000000` → `HAPPY 1`: the biggest input is one of the easiest.

**How we checked it.** The brute force makes 1000 steps and takes digits from text. The fast code takes digits with `% 10` and stops at once. We ran both on many random starts, small and large, and on all the edge cases above. They always agree.

**What is the time complexity?** The outer loop runs at most 16 times for any `n` up to 10^9. Each pass runs the digit loop once, and a number has at most 10 digits. So the work is at most about 16 × 10 = 160 small operations: in general O(steps × digits). The brute force always does 1000 steps, so it does more work for nothing, though it is still fast here.

**What is the space complexity?** O(1): only `n`, `m`, `d`, `s` and `steps`.

**Common mistakes.**

- Stopping only at 1, so sad numbers loop forever.
- Writing OR instead of AND in the stop condition, so the loop never stops.
- Setting `s = 0` once, outside the outer loop.
- Adding the digit `d` instead of its square `d * d`.
- Starting `steps` at 1, or counting numbers instead of arrows.
- Putting `n = s` inside the digit loop, so the number changes while its digits are still being read.

> **Note:** For a quick self-test, run `1`, `4`, `2` and `16`. They test the 0-step case for both words, the shortest sad chain, and a start that is in the loop but not at 4.

**Interesting observations.**

- There are 143 happy numbers from 1 to 1000.
- Since the order of digits does not matter, 79, 97, 709 and 970 are all happy, just like 7: each gives 130 in 1 step, and 130 is in the chain of 7.
- The same "big numbers shrink" argument works for many digit games, such as the sum of the digits or the sum of their cubes.

**Related problems.** `collatz-steps` is another count-the-steps game where the loop runs until a stop value. `armstrong-number-check` uses a digit loop that adds powers of the digits. `kaprekar-routine-steps` is a 4-digit game that always ends at 6174.

**Interview follow-up.** What if nobody told you the loop contains 4? Then you need to notice when any number comes back, without an array. One classic trick uses 2 runners on the same chain: a slow one that makes 1 step at a time and a fast one that makes 2. If there is a loop, the fast one catches the slow one inside it. If the chain ends at 1, both runners reach 1. This needs only 2 variables.

**In the digit square game, loop while `n` is neither 1 nor 4, start a fresh sum at 0 for every step, take the digits of a copy, count the arrows from 0, and print the word with the count.**
