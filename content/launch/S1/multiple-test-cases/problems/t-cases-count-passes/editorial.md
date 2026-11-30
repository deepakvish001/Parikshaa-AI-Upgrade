## Problem

**Gloria Ma'am has the marks of `T` classes (1 ≤ T ≤ 10^4). Class `i` has `n` students (1 ≤ n ≤ 2 × 10^5) and a pass mark `p` (0 ≤ p ≤ 100). Every mark is from 0 to 100. The sum of `n` over all classes is at most 2 × 10^5. For each class, print how many students got at least `p` marks.**

```text
Input:  3
        5 40
        35 40 72 18 90
        3 50
        50 49 51
        4 33
        10 20 30 32
Output: 3
        2
        0
```

It is a counting loop inside a case loop. Two things decide if it is right: the counter starts at 0 for every class, and "at least `p`" means `>=`, not `>`.

## Understand The Problem

**Input.** Line 1 has `T`. Each class takes 2 lines: one with `n` and `p`, and one with the `n` marks. The starter is empty, so you read all of it.

- Does a student with exactly `p` marks pass? **Yes.** "At least `p`" includes `p` itself. In the first class, the mark 40 with `p = 40` passes.
- Can the answer be 0? **Yes.** In the third class nobody reaches 33.
- Can the answer be `n`? **Yes.** With `p = 0`, every student passes, because every mark is at least 0.
- Can the count pass 2^31 − 1? **No.** It is at most `n`, which is at most 2 × 10^5. An `int` is enough.
- Does each class have its own `p`? **Yes.** Read it fresh for every class.

**Output.** `T` lines; line `i` is the number of students of class `i` who passed.

> **Note:** Read the words of the statement with care. "At least `p`" is `x >= p`. "More than `p`" would be `x > p`. One character decides the answer for every student whose mark is exactly `p`.

## Coming Up With The Solution

For one class: set `passed = 0`, read each mark `x`, and add 1 to `passed` when `x >= p`. Print `passed` after the class. Wrap it in the `T` loop, and make `passed` a fresh variable inside that loop, so it is 0 at the start of every class.

**Example 1:** `p = 40`, marks `35 40 72 18 90` → `3`

Why this example? It is the first class of the first sample. The marks 40, 72 and 90 pass. The 40 is exactly the pass mark, so code with `>` gives `2`.

**Example 2:** `p = 50`, marks `50 49 51` → `2`, then `p = 33`, marks `10 20 30 32` → `0`

Why this example? These are the next 2 classes of the first sample. If `passed` is not reset, class 2 prints 3 + 2 = `5`, and class 3 prints `5` again instead of `0`.

**Example 3:** `p = 0`, marks `0 0 5 100` → `4`, then `p = 100`, marks `100 99` → `1`

Why this example? It is the second sample, with both ends of `p`. With `p = 0` everyone passes, even a 0. With `p = 100` only a full 100 passes. Code with `>` prints `2` and `0` here.

| Class | p | Marks | `>=` count | `>` count | Not reset |
|---|---|---|---|---|---|
| 1 | 40 | 35 40 72 18 90 | 3 | 2 | 3 |
| 2 | 50 | 50 49 51 | 2 | 1 | 5 |
| 3 | 33 | 10 20 30 32 | 0 | 0 | 5 |

**Observations.**

- A wrong count from `>` shows only when some mark is exactly `p`. Tests need such marks.
- A missing reset shows only from class 2 on, and best when a later class has fewer passes.
- Each mark is looked at once, so the work is the sum of `n`, plus `T`.

### Brute force

Keep every mark of the class in a list, and count the other way: count the students who **failed** (`x < p`), and print `n` minus that.

```text
READ T
REPEAT T TIMES:
    READ n, p
    READ the n marks into a list
    failed ← 0
    FOR each mark m in the list:
        IF m < p THEN failed ← failed + 1
    PRINT n − failed
```

It is a good check, because the test `m < p` is the exact opposite of `m >= p`. But it stores a whole class for no reason.

### Optimal

```text
READ T
REPEAT T TIMES:
    READ n, p
    passed ← 0              (a fresh counter for this class)
    REPEAT n TIMES:
        READ x
        IF x >= p THEN passed ← passed + 1
    PRINT passed
```

**A wrong turn: `int passed = 0;` above the `while (t--)` loop.** Class 1 is right. Then the counter keeps going: the first sample prints `3 5 5`. That is the reset bug from the lesson.

**Another wrong turn: `if (x > p)`.** Everything else is right, but every student with exactly `p` marks fails. The first sample prints `2 1 0`.

> **Note:** The opposite of `x >= p` is `x < p`, not `x <= p`. When you turn a condition around, the "equal" part moves to the other side.

## Writing The Solution

Check these before you submit:

- Is `passed` declared inside the `T` loop, with `= 0`?
- Do you read `p` for every class, inside the loop?
- Is the test `x >= p`?
- Does the inner loop read all `n` marks of the class?
- Is there exactly one output line per class?
- Do the samples print `3 2 0` and `4 1`, one per line?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:pass-count-dry-run]]

| tc | n | p | Marks that pass | passed |
|---|---|---|---|---|
| 1 | 5 | 40 | 40, 72, 90 | 3 |
| 2 | 3 | 50 | 50, 51 | 2 |
| 3 | 4 | 33 | none | 0 |

Each row starts with `passed = 0`, and each class reads its own `p`.

**What is the time complexity?** O(T + sum of n): each mark is read and compared once. That is at most about 2.1 × 10^5 steps. The brute force has the same time but O(n) memory for the list.

**What is the space complexity?** O(1) for the optimal code.

**Interesting observations.**

- The number of students who failed is `n - passed`. You get it for free.
- Since marks are only from 0 to 100, a class of 2 × 10^5 students has many equal marks. Tests with many marks equal to `p` catch the `>` bug fast.

**Common mistakes.**

- The counter declared above the case loop.
- `>` in place of `>=`.
- Reading `p` once, before the loop, and using it for every class.
- Printing inside the inner loop.

> **Note:** A good hand test for a counting problem has 2 classes, a mark equal to `p`, and a second class with fewer passes than the first.

**Related problems.** `pass-or-fail-mark` decides pass or fail for one student. `t-cases-sum-of-list` resets a total per case in the same way. `t-cases-first-bad-reading` also reads a list per case, but its answer is a position.

**Interview follow-up.** What if each class also needs the highest mark? Add a second per-case variable, `best`, declared inside the loop next to `passed`. Start it at the first mark of the class or at -1, since marks are never negative, and update it for every mark. Both answers then come out of the same single pass.

**Declare the counter inside the case loop, read `p` for every class, and count with `x >= p`.**
