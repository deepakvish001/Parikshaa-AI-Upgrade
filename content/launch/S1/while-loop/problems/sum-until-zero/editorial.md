## Problem

**Numbers come one after another, on one or more lines, and the last one is a 0. Print the sum of the numbers before the 0 and how many of them there were. The 0 itself is not counted.**

```text
Input:  250 -80 1200
        0
Output: 1370 3
```

This is the first problem where you do not know how many numbers will come. There is no `n` at the start. The input simply stops with a special value, the 0. A value like this, which means "the data is over", is called a **sentinel**. The whole skill here is to read the numbers in a `while` loop and to stop at the sentinel without letting it sneak into the answer.

## Understand The Problem

**Input.** Whole numbers separated by spaces and line breaks. The last number is 0, and no other number is 0. Before the 0 there are at most 100000 numbers, and each one is between −1000000000 and 1000000000.

- Can the input be just `0`? **Yes.** Then there are no numbers before it, and you print `0 0`.
- Can the numbers be negative? **Yes.** A negative number is money paid out, so the sum can go below 0.
- Do line breaks matter? **No.** `cin >> x`, `scanf` and the `In` box skip spaces and line breaks in the same way. Read number by number, never line by line.
- How big can the sum get? Up to 100000 × 1000000000 = 10^14. That is far beyond 2^31 − 1, so `total` must be `long long` in C and C++ and `long` in Java.

**Output.** One line: the sum, a space, and the count.

**Process.** Read a number. While it is not 0, add it, count it, and read the next one.

> **Note:** The starter gives you the variables but not the loop. Reading until the sentinel is the part you are practising, so the read lives inside your loop.

## Coming Up With The Solution

Let us run Kunal's cash book by hand. Keep a running `total` and a running `count`, and look at each number as it arrives.

**Example 1:** `250 -80 1200 0` → `1370 3`

Why this example? It is the first sample. 250, then 170, then 1370. Three numbers were added, and then the 0 stopped the loop. The 0 must not raise the count to 4.

**Example 2:** `-500 -1500 / 700 / -300 0` → `-1600 4`

Here each / marks a new line of the input.

Why this example? It is the second sample. The numbers are spread over 3 lines, and most of them are negative. The sum goes −500, −2000, −1300, −1600, so it is below 0 at the end. The line breaks change nothing.

**Example 3:** `0` → `0 0`

Why this example? The day had no entries at all. The very first number is the sentinel, so the loop body must run zero times. Both answers start at 0 and stay at 0.

**Example 4:** `1000000000 1000000000 1000000000 0` → `3000000000 3`

Why this example? The sum is 3000000000, which is bigger than 2147483647, the largest `int`. With an `int` total this prints a wrong, even negative, number.

**Observations.**

- The number of rounds is decided by the data, not by a counter. This is exactly when `while` is the right loop.
- The test `x != 0` must happen **after** a number is read and **before** it is used.
- So one read goes before the loop, and the next read goes at the end of the loop body.
- The sum needs 64 bits; the count is at most 100000, but keeping it `long long` too costs nothing.

### Brute force

Read every word of the input into one list. Find the position of the `"0"`. Everything before it is the data:

```text
words ← all words of the input
stop ← position of "0" in words
PRINT sum of words[0 .. stop-1], stop
```

This is correct and makes a good checker. But it keeps all the numbers in memory at once, and it uses lists, which come later in the course. More importantly, it hides the loop. The real question of this chapter is how to stop at the right moment, one number at a time.

### Optimal

```text
total ← 0
count ← 0
READ x
WHILE x ≠ 0:
    total ← total + x
    count ← count + 1
    READ x
PRINT total, count
```

This is the classic shape for reading until a sentinel: **read, then loop on "not the sentinel", and read again as the last line of the body.** Each number is checked before it is used.

**A wrong turn: reading at the top of the loop.** Many beginners write this:

```text
x ← 1          (just to enter the loop)
WHILE x ≠ 0:
    READ x
    total ← total + x
    count ← count + 1
```

It looks fine, but the check runs before the read. When the 0 arrives, it is added (which does no harm) and counted (which does). For the first sample this prints `1370 4`. The condition of a `while` is only checked at the top of each round, never in the middle.

**Another wrong turn: reading twice.** If you read once before the loop and again at the **top** of the body, the first number is read and then thrown away before it is added. For the first sample, 250 is lost and the 0 is counted: `1120 3`.

> **Note:** Ask "where is the check, and where is the read?" The check must sit between a read and the use of that value, every single time.

## Writing The Solution

Check these before you submit:

- Is there exactly one read before the loop?
- Is the condition `x != 0`, so the 0 ends the loop?
- Is the second read the **last** line of the loop body?
- Is `total` a `long long` (C, C++) or `long` (Java)?
- For only `0`, do you print `0 0`?
- Do you print the sum first, then 1 space, then the count?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `250 -80 1200 0`.

[[visual:sum-zero-dry-run]]

| Round | x | total | count | what happens |
|---|---|---|---|---|
| before | 250 | 0 | 0 | the first number is read |
| 1 | 250 | 250 | 1 | 250 is not 0: add, count, read -80 |
| 2 | -80 | 170 | 2 | add, count, read 1200 |
| 3 | 1200 | 1370 | 3 | add, count, read 0 |
| stop | 0 | 1370 | 3 | 0 ends the loop; print `1370 3` |

The loop body ran 3 times for 3 numbers, and the sentinel was read but never used.

**What is the time complexity?** O(k), where k is the number of entries before the 0: each one is read, added and counted once. The space is O(1), only 3 variables, because no number is kept after it is added. The brute force also takes O(k) time, but O(k) space for the list.

**Interesting observations.**

- The sentinel must be a value that real data can never take. Here no entry is 0, because an entry of 0 rupees would mean nothing happened. If 0 could be real data, you would need another sentinel, like a word `END`.
- The same loop works for any "stop at this value" input: read marks until −1, read names until `STOP`.
- If the data could run out without a sentinel, you would check the read itself, like `while (cin >> x)`. That is a later topic.

**Common mistakes.**

- Counting the sentinel, so the count is 1 too high.
- Reading at the top of the loop, so the first number is lost.
- Keeping the sum in `int`, so 3 big numbers overflow.
- Starting `total` inside the loop, so it is reset to 0 every round.
- Reading line by line, which breaks when several numbers share a line.

> **Note:** For an empty day, the input `0`, the loop runs zero times. A good loop handles "no data" with no extra `if`.

**Related problems.** `count-digits-while` is another loop whose number of rounds is set by the data, not by a counter. `halve-to-one` keeps changing one number until it reaches a stopping value.

**Interview follow-up.** How would you also print the largest entry? Keep a `best` variable, set it from the first number, and compare inside the loop. Be careful: if the input is only `0`, there is no largest entry, so you must decide what to print.

**Read once before the loop, test for the sentinel in the condition, read again as the last line of the body, and keep the sum in 64 bits.**
