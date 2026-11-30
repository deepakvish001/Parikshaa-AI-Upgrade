## Problem

**A booking takes every seat from `f` to `l`, both included. Print how many seats it has and the sum of the seat numbers, using a `for` loop.**

```text
Input:  5 9
Output: 5 35
```

This problem has two traps, and each one is a classic. The first is the count: from 5 to 9 there are 5 seats, not 9 − 5 = 4. The second is the size of the sum: seats 1 to 10^6 add up to 500000500000, which is far past what an `int` can hold. A good loop gets both right.

## Understand The Problem

**Input.** One line with 2 whole numbers, `f` and `l`. The starter has already read them into `int` variables called `f` and `l`.

- Can `f` be equal to `l`? **Yes.** Then the block is 1 seat, and the sum is that seat number.
- Can `f` be bigger than `l`? **No.** The statement promises `f` ≤ `l`, so the block is never empty.
- Do `f` and `l` fit in an `int`? **Yes.** They are at most 10^6.
- Does the sum fit in an `int`? **No.** It can reach 500000500000. An `int` stops at 2147483647.

**Output.** One line: the count, a single space, the sum. For the sample: `5 35`.

**Process.** Let `i` take every seat number from `f` to `l`. In every round, add 1 to `count` and add `i` to `total`. After the loop, print both.

> **Note:** "From `f` to `l`, both included" always has `l - f + 1` values. The `- f` removes the seats before the block, and the `+ 1` puts back seat `f` itself. Write this on the first line of your rough work, every time.

## Coming Up With The Solution

Let us count a few bookings by hand, the way Vanita does at the counter.

**Example 1:** `5 9` → seats 5, 6, 7, 8, 9 → `5 35`

Why this example? It is the first sample. The count is 5, while 9 − 5 is 4. If your program prints `4 35`, you subtracted and forgot the `+ 1`.

**Example 2:** `7 7` → seat 7 only → `1 7`

Why this example? It is the smallest block. A loop with `i < l` runs 0 rounds here and prints `0 0`. Testing `f = l` is the fastest way to catch that bug.

**Example 3:** `1 65536` → `65536 2147516416`

Why this example? The sum is just past 2147483647. A program with an `int` total gets every small test right and fails here. The count is still small; only the sum is big.

**Example 4:** `1 1000000` → `1000000 500000500000`

Why this example? It is the biggest input. The loop runs 10^6 rounds, which is fast, and the sum is the largest possible.

**Observations.**

- The first seat in the loop is `f`, and the last one is `l`. So the start is `i = f` and the condition is `i <= l`.
- The count at the end is `l - f + 1`. You can use this to check your loop.
- The sum only grows, and each round adds at most 10^6. After 10^6 rounds it is about 5 × 10^11. That needs 64 bits.
- There is also a formula for the sum: `(f + l) × (l - f + 1) / 2`. The first and last seat add to `f + l`, the second and second-last add to the same, and so on.

### Brute force

The most literal way is to walk the whole gallery from seat 1 and keep only the seats in the block:

```text
READ f, l
count ← 0
total ← 0
FOR seat FROM 1 TO l (both included):
    IF seat >= f:
        count ← count + 1
        total ← total + seat
PRINT count, total
```

It is correct, but it wastes rounds on the seats 1 to `f - 1`, which are not in the block. It is useful as a second opinion on small tests.

### Optimal

Start the loop at the first seat of the block:

```text
READ f, l
count ← 0
total ← 0            (64-bit)
FOR i FROM f TO l (both included):
    count ← count + 1
    total ← total + i
PRINT count, total
```

In C, C++, Java and JavaScript the loop line is `for (int i = f; i <= l; i++)`. In Python it is `for i in range(f, l + 1)`, because `range` stops before its end value. The loop does exactly `l - f + 1` rounds.

**A wrong turn: `l - f` as the count.** "From 5 to 9 is 9 minus 5, so 4 seats." This is the fence-post error again. You counted the steps between seats, not the seats. The sample prints `4 35`.

**Another wrong turn: an `int` total.** The program looks fine, it passes both samples, and it gets Wrong Answer on a hidden test. For seats 1 to 65536 the true sum is 2147516416. An `int` cannot hold it, so the value wraps round to a negative number. Nothing crashes; the answer is just wrong.

> **Note:** When you choose a type, ask: what is the biggest value this variable can ever hold? For `count` it is 10^6, so `int` is fine. For `total` it is 500000500000, so it must be `long long` or `long`.

## Writing The Solution

Check these before you submit:

- Does `i` start at `f`, not at 0 or 1?
- Is the condition `i <= l`, so that seat `l` is counted?
- In Python, is it `range(f, l + 1)`?
- Is `total` a 64-bit type, and does C print it with `%lld`?
- Is the count printed first, then 1 space, then the sum?
- Does `7 7` give `1 7`?

[[code-tabs]]

The JavaScript tab uses a plain Number. That is safe here, because a Number holds every whole number up to about 9 × 10^15, and our sum stays below 10^12.

## Testing / Reflection

Let us dry-run the code on the first sample, `5 9`.

[[visual:seats-dry-run]]

| Round | i | count after | total after |
|---|---|---|---|
| start | – | 0 | 0 |
| 1 | 5 | 1 | 5 |
| 2 | 6 | 2 | 11 |
| 3 | 7 | 3 | 18 |
| 4 | 8 | 4 | 26 |
| 5 | 9 | 5 | 35 |

Then `i` becomes 10, and `10 <= 9` is false. The loop stops, and the program prints `5 35`.

> **Note:** The invariant here is: "after the round for seat `i`, `count` is the number of seats from `f` to `i`, and `total` is their sum". Check it on any row: after seat 7, the seats are 5, 6, 7, so the count is 3 and the sum is 18. The table agrees.

**What is the time complexity?** O(l - f + 1): one round per seat, and each round does 2 additions. At most 10^6 rounds. The brute force is O(l), because it starts at seat 1. The formula is O(1).

**What is the space complexity?** O(1). We keep only `i`, `count` and `total`.

**Interesting observations.**

- `count` never needs 64 bits, but `total` does. Two variables in the same loop can need different types.
- `l - f + 1` and `(f + l) × count / 2` give a quick check of any output. For `5 9`: 5 seats, and (5 + 9) × 5 / 2 = 35.
- The product `(f + l) × count` itself can pass the `int` limit, so a formula answer needs 64 bits too.

**Common mistakes.**

- Printing `l - f` as the count.
- Writing `i < l` or `range(f, l)`, which loses the last seat.
- Keeping the sum in an `int`.
- In C, printing a `long long` with `%d` instead of `%lld`.
- Printing the two numbers on 2 lines, or in the wrong order.

**Related problems.** `fence-posts-count` is the same `+ 1` with a step of `g` metres instead of 1 seat. `fix-the-sum-loop` gives you a broken program that adds 1 + 2 + … + `n`, with the same two bugs to find: a wrong loop limit and a too-small type.

**Interview follow-up.** What if the booking takes only the even seats from `f` to `l`? Start at the first even number at least `f`, and step by 2. Then ask the two questions again: what is the first value, and what is the last value? Trace `5 9` by hand: seats 6 and 8, count 2, sum 14.

**From `f` to `l` with both ends is `l - f + 1` seats: loop `i <= l`, and keep the sum in 64 bits.**
