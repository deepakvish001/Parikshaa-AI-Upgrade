## Problem

**Pay `a` rupees (0 to 10^6) with as many 500 notes as possible, then as many 200 notes as possible, then as many 100 notes as possible. Print the 3 counts and the amount still left, which is less than 100.**

```text
Input:  1880
Output: 3 1 1 80
```

The problem is a chain. Each note works only on what the bigger note left behind. `/` gives the count, `%` gives what is passed down to the next note.

## Understand The Problem

**Input.** One whole number `a`. The starter has already read it.

- How big can `a` be? Up to 10^6. Every value here, and every count, fits easily in `int`.
- Can `a` be 0? **Yes.** Then all 4 numbers are 0.
- Can `a` be less than 100? **Yes.** Then no note is used and the whole amount goes by UPI.

**Output.** One line with 4 numbers and single spaces, in this order: 500 notes, 200 notes, 100 notes, rupees left.

**Process.** Harish always takes the biggest note first. He never goes back. Once the 500 notes are counted, the rest is a new, smaller problem with only 200 and 100 notes. After the 200 notes, it is a smaller problem again.

> **Note:** "As many as possible" is the words-version of `/`. "What is still to pay" is the words-version of `%`. When you see both phrases, you will almost always write a `/` and a `%` with the same number.

## Coming Up With The Solution

Let us pay some amounts by hand.

**Example 1:** `1880` → `3 1 1 80`

Why this example? It is the first sample, and every kind of note is used. 1880 / 500 = 3 and 1880 % 500 = 380. Then 380 / 200 = 1 and 380 % 200 = 180. Then 180 / 100 = 1 and 180 % 100 = 80. Check: 1500 + 200 + 100 + 80 = 1880.

**Example 2:** `900` → `1 2 0 0`

Why this example? It is the second sample. After 1 note of 500, the rest 400 is exactly 2 notes of 200. So the 100 count is 0. A program that counts 200 notes from the full 900 says 4, which is wrong: 4 notes of 200 plus 1 note of 500 is 1300, more than 900.

**Example 3:** `499` → `0 2 0 99`

Why this example? No 500 note fits, so the first count is 0 and the full 499 passes down. 2 notes of 200 leave 99, which is too small for a 100 note.

**Example 4:** `100` → `0 0 1 0`

Why this example? Only the smallest note is used. It shows that a count of 0 is still printed, so the reader always sees 4 numbers.

**Observations.**

- The rest after 500 notes is 0 to 499. So there are at most 2 notes of 200 (400 fits, 600 does not).
- The rest after 200 notes is 0 to 199. So there is at most 1 note of 100.
- The last amount left is always 0 to 99.
- Because 500, 200 and 100 are all multiples of 100, the amount left is always the same as `a % 100`. That is a handy check, but the counts still need the chain.

### Brute force

Pay the way a person counts notes on the table:

```text
FOR each note in 500, 200, 100:
    count ← 0
    WHILE a ≥ note: a ← a − note, count ← count + 1
    remember count
PRINT the 3 counts, then a
```

It is clearly right, because it does exactly what Harish does. But it needs loops (later in S1) and, for 10^6, it hands over 2000 notes one by one. It is our checker.

### Optimal

Replace each loop with one `/` and one `%`:

```text
READ a
n500 ← a / 500      r1 ← a % 500
n200 ← r1 / 200     r2 ← r1 % 200
n100 ← r2 / 100     left ← r2 % 100
PRINT n500, n200, n100, left
```

Each line has the same shape: "count = rest / note, new rest = rest % note". Only the note and the name of the rest change. Giving each rest its own name (`r1`, `r2`) makes the chain easy to read and easy to check.

**A wrong turn.** "200 notes are `a / 200`." This forgets that the 500 notes already took part of the money. For `900` it says 4 notes of 200, and the total paid becomes more than `a`. Every later count must use the rest, not `a`.

**Another wrong turn.** "The rest for the 100 notes is `a % 200`." It looks close, and it even works for some amounts, like `400`. But `a % 200` jumps over the 500 step. When an odd number of 500 notes was used, `a % 200` is 100 more than the true rest. For `1880` it counts 0 notes of 100 instead of 1.

> **Note:** You can reuse one box with the shortcut `%=`: `rest = a; n500 = rest / 500; rest %= 500;` and so on. That is fine. The danger is only when you go back to `a` by mistake. New names for each rest make that mistake hard to make.

## Writing The Solution

Check these before you submit:

- Does the 200 count use what is left after the 500 notes?
- Does the 100 count use what is left after the 200 notes?
- Is the last number less than 100?
- Is the order 500, 200, 100, left, with single spaces?
- In Python, did I use `//` and not `/`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `1880`.

[[visual:mandi-notes-dry-run]]

| Step | n500 | r1 | n200 | r2 | n100 | left |
|---|---|---|---|---|---|---|
| fives | 3 | 380 | – | – | – | – |
| twos | 3 | 380 | 1 | 180 | – | – |
| ones | 3 | 380 | 1 | 180 | 1 | 80 |

Then the print line writes `3 1 1 80`. Do the money check from the table: 3 × 500 + 1 × 200 + 1 × 100 + 80 = 1880. It matches `a`.

Try the biggest input too: `1000000`. 1000000 / 500 = 2000 with rest 0, so the other counts are 0. The answer is `2000 0 0 0`.

**What is the time complexity?** O(1). 6 operations and a print, whatever `a` is.

**What is the space complexity?** O(1): a few `int` boxes.

**Interesting observations.**

- The same chain works for any set of notes, as long as you go from the biggest to the smallest.
- The order of the lines matters. If you count the 100 notes before the 200 notes, you get a different, wrong split.
- The check "sum of note × count, plus left, equals `a`" catches almost every slip.

**Common mistakes.**

- Using `a` again in a later step instead of the rest.
- Printing the counts in the wrong order.
- Forgetting to print a count when it is 0.
- Python `/` printing `3.76` instead of `3`.

> **Note:** For money, many beginners reach for decimals. Here all amounts are whole rupees, so whole-number `/` and `%` are exactly right. Decimals would only add rounding trouble.

**Related problems.** `seconds-to-hms` is the same chain with 3600 and 60 in place of notes. `equal-share-and-left` uses one `/` and one `%` to share sweets equally.

**Interview follow-up.** What if the cashier also had 2000 notes and 50 notes? Add one line on top for 2000 and one line at the bottom for 50. The pattern does not change: biggest first, and each step works on the rest of the step before it.

**Count with `/`, pass the rest down with `%`, and never go back to the full amount.**
