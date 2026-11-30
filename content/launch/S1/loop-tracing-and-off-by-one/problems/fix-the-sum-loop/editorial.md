## Problem

**The starter should print 1 + 2 + … + `n` for any `n` from 1 to 10^6. It runs, but it has an off-by-one bug and a type bug. Find both and fix them.**

```text
Input:  5
Output: 15
```

This is a "fix the bug" problem. You do not write the program from nothing. You get Lalit's program, which compiles and runs, and gives Wrong Answer. Your job is to find out where it goes wrong, and to change as little as possible. The lesson's method fits exactly: smallest failing input, trace, compare, change one thing.

## Understand The Problem

**Input.** One whole number `n`. The starter has already read it into an `int` called `n`. That part is correct.

**The starter.** Here is the C++ version. The other languages have the same loop.

```cpp
int total = 0;
for (int i = 1; i < n; i++) {
    total += i;
}
cout << total << "\n";
```

- Is the reading of `n` a bug? **No.** `n` is at most 10^6, so an `int` holds it.
- Does `i` need 64 bits? **No.** It goes up to `n`, at most 10^6.
- Does `total` need 64 bits? **Yes.** 1 + … + 10^6 is 500000500000.
- In Python and JavaScript, is there a type bug? **No.** Python numbers grow as needed, and a JavaScript Number holds whole numbers up to about 9 × 10^15. Only the loop bug is there.

**Output.** One line with the sum 1 + 2 + … + `n`, with `n` included.

> **Note:** The formula from Mishra Sir's board is a free checker: the sum is `n × (n + 1) / 2`. For 5 that is 15, for 100 it is 5050. Whenever you change the program, compare its output with the formula.

## Coming Up With The Solution

Let us run the starter on small inputs and compare with the right answer.

**Example 1:** `5` → right answer 15, starter prints 10

Why this example? It is the first sample. The gap is 5, which is exactly `n`. That is a strong clue: the last number is not being added.

**Example 2:** `1` → right answer 1, starter prints 0

Why this example? It is the smallest failing input. The starter's loop checks `1 < 1`, which is false, so it runs 0 rounds. A loop that runs 0 rounds when it should run 1 has a wrong condition.

**Example 3:** `65536` → right answer 2147516416

Why this example? Suppose you fixed only the loop. Every small test now passes. But this sum is just past 2147483647, the biggest `int`. In C, C++ and Java the `int` total wraps round to a negative number. This is the second bug.

**Example 4:** `1000000` → 500000500000

Why this example? It is the largest input. The loop runs 10^6 rounds, which is fast. Only a 64-bit total gets it right.

**The trace of the starter for `5`.**

| i | i < 5? | total after |
|---|---|---|
| 1 | yes | 1 |
| 2 | yes | 3 |
| 3 | yes | 6 |
| 4 | yes | 10 |
| 5 | no: stop | 10 |

The trace shows it at once: `i` never gets to add 5. The loop stops 1 round early.

**Observations.**

- The first value of `i` is 1. That is right: the sum starts at 1.
- The last value of `i` should be `n`, but `i < n` stops at `n - 1`. That is the off-by-one bug.
- The type of `total` is `int`, but the biggest sum needs 64 bits. That is the type bug.
- The 2 bugs show on different tests. Small tests catch the first, only big tests catch the second.

### Brute force

The brute way is to throw the starter away and write the sum again from scratch, carefully:

```text
READ n
total ← 0             (64-bit)
i ← 1
WHILE i <= n:
    total ← total + i
    i ← i + 1
PRINT total
```

It works, but it misses the point. In a real job you cannot rewrite every program that has a bug. You must learn to find the one line that is wrong.

### Optimal

Keep the starter and change exactly 2 things:

```text
READ n
total ← 0             (change 1: 64-bit, not int)
FOR i FROM 1 TO n (both included):     (change 2: i <= n, not i < n)
    total ← total + i
PRINT total
```

In C++ the 2 changed lines are `long long total = 0;` and `for (int i = 1; i <= n; i++)`. In Java it is `long total = 0;`. In C it is `long long total = 0;` and also the print: `printf("%lld\n", total);`, because `%d` prints an `int`. In Python the fix is `range(1, n + 1)`.

**A wrong turn: fixing only the loop.** You change `<` to `<=`, run both samples, see `15` and `1`, and submit. Wrong Answer on a hidden test. The samples are small, so the `int` never overflows on them. Always ask what the biggest value of each variable can be.

**Another wrong turn: fixing only the type.** You see "the sum can be big", change `int` to `long long`, and stop there. Now even the sample `5` prints 10. A bigger box does not help if the loop does not put the last number in it.

**A third wrong turn: fixing the wrong end.** Some change the start to 0, as in `range(0, n)`. That adds 0 first and still stops before `n`. The output does not change at all. Trace before you change: the trace shows the missing value is at the end, not at the start.

> **Note:** Change one thing at a time and run again after each change. If you change 3 lines at once and the answer becomes right, you do not know which change fixed it, or whether one of them broke something else.

## Writing The Solution

Check these before you submit:

- Is the condition `i <= n` (Python: `range(1, n + 1)`)?
- Does `i` still start at 1?
- Is `total` a `long long` (C, C++) or a `long` (Java)?
- In C, does the print use `%lld`?
- Does `1` give 1, and does `65536` give 2147516416?
- Did you leave the reading of `n` as it was?

[[code-tabs]]

Each tab is the starter with only the fixed lines changed. Compare it line by line with your own starter: the reading and the print stay the same.

## Testing / Reflection

Let us dry-run the fixed code on the first sample, `5`.

[[visual:fixed-sum-dry-run]]

| i | i <= 5? | total after |
|---|---|---|
| 1 | yes | 1 |
| 2 | yes | 3 |
| 3 | yes | 6 |
| 4 | yes | 10 |
| 5 | yes | 15 |
| 6 | no: stop | 15 |

Put this table next to the starter's table. They agree until the row for 5. That first different row is exactly where the bug was.

> **Note:** The invariant is: "after the round for `i`, `total` is 1 + 2 + … + `i`". When the loop stops, the last round was `i = n`, so `total` is 1 + … + `n`. In the starter the last round was `i = n - 1`, so the invariant tells you the answer is short by `n`.

**What is the time complexity?** O(n): one round per number, each round 1 addition. At most 10^6 rounds. The formula `n × (n + 1) / 2` is O(1), but compute it in 64 bits, because `n × (n + 1)` alone passes the `int` limit.

**What is the space complexity?** O(1). We keep only `i` and `total`.

**Interesting observations.**

- The gap between the starter and the right answer is always exactly `n`. A gap equal to the last value is the fingerprint of a loop that stops 1 round early.
- The largest `n` whose sum fits in an `int` is 65535. From 65536 on, an `int` total is wrong.
- Overflow does not crash the program. It quietly gives a wrong number, so only a big test finds it.

**Common mistakes.**

- Fixing one bug and stopping.
- Changing the start instead of the condition.
- Using `long long` but still printing with `%d` in C.
- Checking with the formula `n * (n + 1) / 2` computed in `int`, which overflows too.
- Forgetting to run the big tests yourself before submitting.

**Related problems.** `every-kth-number` is another loop where `<` instead of `<=` loses the last value, but only on some inputs. `trace-doubling-loop` trains the same habit of tracing a loop round by round before you trust it.

**Interview follow-up.** An interviewer gives you a loop and says "this is wrong somewhere". A calm answer is: "Let me try `n` = 1 and `n` = 2 by hand, then the largest `n`." Small inputs find the limit bugs; the largest input finds the type bugs. Say both out loud.

**Fix both bugs: let the loop reach `n` with `i <= n`, and keep the total in 64 bits.**
