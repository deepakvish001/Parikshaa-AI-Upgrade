## Problem

**You get `n` score changes (1 ≤ n ≤ 100000), each a whole number from −1000000000 to 1000000000. Print 3 counts on one line: how many changes are positive, how many are negative, and how many are zero, in that order.**

```text
Input:  7
        10 -5 0 20 15 0 -10
Output: 3 2 2
```

This is a counting problem. A `for` loop visits each number once. Inside the loop, an `if-else` ladder decides which of 3 boxes gets one more. The loop is easy. The traps are in the ladder and in the order of the output.

## Understand The Problem

**Input.** The first line has `n`. The starter has already read it. The second line has the `n` changes. You read them yourself, one per round of the loop.

- Can a change be 0? **Yes.** A pass gives 0 points. Zero is neither positive nor negative, so it has its own count.
- Can all the changes be of one kind? **Yes.** Then 2 of the counts are 0, and you still print them, like `0 3 1` or `5 0 0`.
- Can the numbers be huge? Up to 1000000000 in size. That fits in an `int`. We never add them up, so no total can overflow.
- The counts are at most 100000, so `int` is fine for them too.

**Output.** One line with 3 whole numbers and single spaces: positive count, negative count, zero count. The 3 counts always add up to `n`.

**Process.** Start 3 counters at 0. For each change, add 1 to exactly one counter. Print them.

> **Note:** The order is fixed: positive, then negative, then zero. The output `2 3 2` and the output `3 2 2` are different answers. Read the output format before you type the print line.

## Coming Up With The Solution

Let us count a few lists by hand.

**Example 1:** `10 -5 0 20 15 0 -10` → `3 2 2`

Why this example? It is the first sample and it has all 3 kinds. The positive ones are 10, 20 and 15: that is 3. The negative ones are −5 and −10: that is 2. The zeros are the 2 passes. Also, the positive count and the negative count are different, so printing them in the wrong order shows up at once.

**Example 2:** `-3 -8 0 -1` → `0 3 1`

Why this example? It is the second sample. No change is positive, so the first count is 0. You must still print that 0. A program that prints only the counts that are not zero would print `3 1`, which is wrong.

**Example 3:** `0 0 0 4 -2` → `1 1 3`

Why this example? There are many zeros here. A ladder that starts with `x >= 0` puts every 0 into the positive box. It would print `4 1 0`. The right ladder asks `x > 0` first, so 0 falls through to its own box.

**Example 4:** `1 -1 0 1` → `2 1 1`

Why this example? These are the smallest numbers of each kind. The values 1 and −1 sit right next to 0. Any test that is off by one, like `x > 1` for positive, would get them wrong.

Here is a trace of Example 1. Each row is one round of the loop.

| i | x | pos | neg | zero |
|---|---|---|---|---|
| 1 | 10 | 1 | 0 | 0 |
| 2 | -5 | 1 | 1 | 0 |
| 3 | 0 | 1 | 1 | 1 |
| 4 | 20 | 2 | 1 | 1 |
| 5 | 15 | 3 | 1 | 1 |
| 6 | 0 | 3 | 1 | 2 |
| 7 | -10 | 3 | 2 | 2 |

**Observations.**

- Every number lands in exactly one box. So after the loop, `pos + neg + zero` equals `n`. This is a free check of your code.
- The 3 tests `x > 0`, `x < 0` and "anything else" cover all whole numbers with no gaps and no overlaps. The "else" catches only 0.
- We do not need to store the numbers. Each one is read, sorted into a box and forgotten.

### Brute force

A slower but very literal way: keep all the changes as text. A text that starts with `-` is negative. The text `0` is zero. Everything else is positive. Build 3 lists this way and print their lengths.

```text
READ n and the n changes as text
negative ← changes that start with "-"
zeros    ← changes equal to "0"
positive ← the other changes
PRINT size of positive, size of negative, size of zeros
```

It never compares numbers, so it is a good independent check of the ladder. But it stores everything, and the way it builds `positive` checks each change against the other lists, so it gets slow when `n` is large.

### Optimal

```text
READ n
pos ← 0, neg ← 0, zero ← 0
FOR i FROM 1 TO n:
    READ x
    IF x > 0 THEN pos ← pos + 1
    ELSE IF x < 0 THEN neg ← neg + 1
    ELSE zero ← zero + 1
PRINT pos, neg, zero
```

The loop runs exactly `n` rounds, because `i` goes 1, 2, …, `n`. Each round reads one change.

**A wrong turn: `x >= 0` for positive.** It feels natural to split numbers into "0 and up" and "below 0". But then the `else` for zero is never reached. For `0 0 0 4 -2` the program prints `4 1 0`. The fix is the strict `x > 0`.

**Another wrong turn: printing in the order you counted.** Some people write the zero test first in the ladder, then print `zero` first as well. The ladder order does not matter, but the print order does. Always print positive, negative, zero.

> **Note:** Reading inside the loop is the key habit of this chapter. The starter reads only `n`. Each round of your `for` loop reads one more number. If you read outside the loop, you get only the first change.

## Writing The Solution

Check these before you submit:

- Do the 3 counters start at 0, before the loop?
- Does the loop run exactly `n` rounds (`i = 1; i <= n`)?
- Is one change read inside each round?
- Is the first test strict, `x > 0`?
- Does the zero case go to its own counter?
- Is the print order positive, negative, zero, with single spaces?
- Does `pos + neg + zero` equal `n` on your own tests?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:sign-groups-dry-run]]

| Step | i | x | pos | neg | zero |
|---|---|---|---|---|---|
| start | – | – | 0 | 0 | 0 |
| round 1 | 1 | 10 | 1 | 0 | 0 |
| round 3 | 3 | 0 | 1 | 1 | 1 |
| end | – | – | 3 | 2 | 2 |

After the 7th round the counts are 3, 2 and 2, and `3 2 2` is printed.

**What is the time complexity?** O(n): one round per change, and each round does at most 2 comparisons. For `n = 100000` that is very fast.

**What is the space complexity?** O(1): 3 counters and the current number. The brute force needs O(n) to keep every change.

**Interesting observations.**

- The sign of a number is the first decision you learnt. Here it runs `n` times. Many loop problems are just an old decision put inside a loop.
- If you know 2 counts and `n`, you know the third: `zero = n − pos − neg`. Some people use this to skip one counter. It works, but 3 counters are easier to check.

**Common mistakes.**

- Using `x >= 0`, so zeros become positive.
- Printing the counts in a different order.
- Reading only one number outside the loop.
- Starting the loop at 0 and going to `n` with `<=`, which reads one number too many.
- Leaving out a count that is 0.

> **Note:** Test a list with only zeros, like `0 0 0`. The answer is `0 0 3`. It catches the `>= 0` mistake at once.

**Related problems.** `smallest-and-largest-of-n` also reads `n` numbers in a loop and keeps a few values up to date. `power-mod-loop` uses a loop to repeat one multiplication instead of one decision.

**Interview follow-up.** How would you also print the sum of only the positive changes? Add a 4th variable, and add `x` to it inside the `x > 0` branch. That sum can reach 100000 × 1000000000 = 10^14, so it needs a 64-bit `long long` even though each change fits in an `int`.

**Read one number per round, test `x > 0` first so that 0 gets its own box, and print the counts in the order asked: positive, negative, zero.**
