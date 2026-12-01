## Problem

**Daniel's book has trip profits (each from −10^6 to 10^6), one per line, and then the end marker `1000001`. There are 1 to 10^5 trips. Print the smallest trip, the biggest trip, and the average of the trips with exactly 2 decimals.**

```text
Input:  1200
        450
        980
        2100
        1000001
Output: 450 2100 1182.50
```

This problem mixes 2 loop ideas from the module: a sentinel loop that reads "until a special number", and a running minimum, maximum and total. Each idea is easy alone. Together they have 3 classic traps.

## Understand The Problem

**Input.** We are not told how many trips there are. We only know that the list ends with `1000001`. The starter declares `x`, `total`, `count`, `lo` and `hi`, and you write the read loop.

- Is `1000001` a trip? **No.** It must not change the minimum, the maximum, the total or the count.
- Can every trip be a profit? **Yes.** Then the minimum is a positive number, not 0.
- Can every trip be a loss? **Yes.** Then the maximum is negative.
- Can the total pass 2^31 − 1? **Yes.** 10^5 trips of 10^6 make 10^11. One trip fits in an `int`, but the total needs 64 bits.
- Is the average a whole number? **Not always.** 50 / 3 is 16.666..., printed as `16.67`.

**Output.** One line: the minimum, the maximum and the average, with single spaces.

> **Note:** A sentinel is a value that only marks the end. The safe shape is "read, test, use, read again". Read one number before the loop, test it in the `while`, use it inside, and read the next one as the last step of the body.

## Coming Up With The Solution

Daniel reads his book line by line. He keeps 4 things in his head: the worst trip so far, the best trip so far, the sum so far, and how many trips he has seen. When he reaches `1000001`, he stops and divides. That is exactly the loop we write.

**Example 1:** `1200 450 980 2100`, then `1000001` → `450 2100 1182.50`

Why this example? It is the first sample. Every trip is a profit. If `lo` starts at 0, no trip is smaller than 0, and the program prints `0` as the minimum. Starting `lo` from the first trip fixes it. The average 1182.5 also shows that we must print 2 decimals: `1182.50`, not `1182.5`.

**Example 2:** `-300 500 -150`, then `1000001` → `-300 500 16.67`

Why this example? It is the second sample. The minimum is negative, and the average 50 / 3 is not a whole number. An integer division would give 16, so we must divide as a decimal.

**Example 3:** `-5 -2 -9`, then `1000001` → `-9 -2 -5.33`

Why this example? Every trip is a loss. If `hi` starts at 0, the maximum wrongly stays 0. This is the mirror of Example 1.

**Example 4:** `5`, then `1000001` → `5 5 5.00`

Why this example? It is the shortest list. The loop body runs once. The minimum, the maximum and the average are all the same trip.

| x read | in the loop? | lo | hi | total | count |
|---|---|---|---|---|---|
| 1200 | yes | 1200 | 1200 | 1200 | 1 |
| 450 | yes | 450 | 1200 | 1650 | 2 |
| 980 | yes | 450 | 1200 | 2630 | 3 |
| 2100 | yes | 450 | 2100 | 4730 | 4 |
| 1000001 | no | 450 | 2100 | 4730 | 4 |

**Observations.**

- The last row is read but never used. That is what a sentinel is for.
- `lo` and `hi` can only start from a real trip. The problem promises at least 1 trip, so the first number read is always a trip.
- `count` is never 0 at the end, so the division is always safe.

### Brute force

Read all the numbers into a list. Cut the list where `1000001` stands. Then let the language find `min`, `max` and `sum`.

```text
nums ← all the numbers of the input
trips ← the part of nums before 1000001
PRINT min(trips), max(trips), sum(trips) / length(trips) with 2 decimals
```

It is correct, but it keeps up to 10^5 numbers in memory, and it uses lists, which come later in the course.

### Optimal

```text
total ← 0, count ← 0          (total is 64-bit)
READ x
lo ← x, hi ← x
WHILE x ≠ 1000001:
    total ← total + x
    count ← count + 1
    IF x < lo: lo ← x
    IF x > hi: hi ← x
    READ x
PRINT lo, hi, total / count with 2 decimals
```

**A wrong turn: a do-while that reads, adds and only then tests.** The body runs for `1000001` too. The maximum always becomes `1000001`, the count is 1 too big, and the average is far too high. The first sample prints `450 1000001 200946.20`.

**Another wrong turn: `lo = 0` and `hi = 0`.** It looks harmless. It is right when the trips have both signs, which is why it can pass a weak test. It is wrong when all trips are profits, or all are losses.

> **Note:** Never start a minimum or a maximum at a number you made up, like 0. Start it at the first real value. Then it is always a value from the list.

## Writing The Solution

Check these before you submit:

- Is the first number read before the `while`?
- Is the next number read as the last line of the loop body?
- Do `lo` and `hi` start from the first trip?
- Is `total` 64-bit (`long long`, `long`)?
- Do you divide as a decimal, with `(double) total / count`?
- Do you print exactly 2 decimals?
- Do the samples print `450 2100 1182.50` and `-300 500 16.67`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:trip-book-dry-run]]

| step | x | what happens |
|---|---|---|
| before the loop | 1200 | `lo` and `hi` become 1200 |
| pass 1 to 4 | 1200, 450, 980, 2100 | added and counted |
| test | 1000001 | the loop stops; nothing is added |

**What is the time complexity?** O(n), where n is the number of trips: each number is read once and costs a few steps. With 10^5 trips that is a few hundred thousand steps. The space is O(1): 5 variables, no matter how long the book is. The brute force has the same time but O(n) space.

**Interesting observations.**

- Rounding to 2 decimals is done by the print format. You do not round by hand.
- An exact tie like 2.125 could round differently in different languages, so the tests avoid it. You do not need to handle it.
- If the sentinel were 0, a trip of 0 rupees could not be written. That is why Daniel picked a number that no trip can reach.

**Common mistakes.**

- Adding the sentinel as a trip.
- Starting `lo` or `hi` at 0.
- Dividing 2 whole numbers and getting 16 instead of 16.67.
- An `int` total that wraps for big books.
- Printing `1182.5` instead of `1182.50`.

> **Note:** Test a sentinel loop with 3 kinds of input: 1 value, all values of one sign, and a mix. Each kind catches a different bug.

**Related problems.** `sum-until-zero` is the plain sentinel loop with a total and a count. `smallest-and-largest-of-n` keeps a minimum and a maximum when the count is given. `average-marks-two-decimals` prints a decimal average with 2 decimals.

**Interview follow-up.** What if Daniel also wants to know on which trip the best profit came, the first such trip on a tie? Keep a counter of the trip number, and save it in `best_at` whenever `x > hi`. A strict `>` keeps the first trip on a tie.

**Read before the loop, test in the `while`, read again last; start `lo` and `hi` from the first value; sum in 64 bits; divide as a decimal.**
