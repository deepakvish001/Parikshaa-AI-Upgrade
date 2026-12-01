## Problem

**Room 12 splits the Sunday tiffin bill among the people who ate. Each pays `total / people`. The starter divides by the wrong variable, so it crashes when nobody went home and prints a wrong share on other days. Find the mistake and fix it.**

```text
Input:  360 4 0
Output: 90
```

This time the first thing you see is not a wrong line. It is a Runtime Error: the program stops in the middle.

## Understand The Problem

This is a "fix the bug" problem, and the bug is a crash. A Runtime Error happens while the program runs. At this stage the one you will meet is division by zero. A whole number divided by 0 has no answer, so the program cannot go on.

> **Note:** The fix for a crash is never "hide the error". The fix is to find which value was zero, and why your code divides by it.

**Input.** One line with 3 whole numbers: `total` (1 to 100000), `people` (1 to 100) and `absent` (0 to 100). The `total` is always a multiple of `people`. The starter has already read all 3.

**Output.** One number: the share of each person who ate, `total / people`.

**The starter.** Here is the C++ version. The other languages have the same lines.

```cpp
int share = total / absent;
cout << share << "\n";
```

Step one: run the starter on both samples and compare.

| Test | Expected | Starter gives |
|---|---|---|
| `360 4 0` | `90` | Runtime Error |
| `600 5 2` | `120` | `300` |

**Read the error.** C++ stops with `Floating point exception`. It says "floating point" even for whole numbers; read it as "divided by zero". C++ gives no line number, so look for every `/` in the code. Java says `ArithmeticException: / by zero` and gives the line. Python says `ZeroDivisionError`. JavaScript does not crash at all: it prints `Infinity`, which is just a wrong answer.

There is only one `/`: `total / absent`. In the first sample `absent` is 0. That explains the crash. The second sample shows something more: even when `absent` is not 0, the answer is wrong. So the problem is not only "zero". The problem is that we divide by the wrong thing.

## Coming Up With The Solution

Let us work out the right share for a few bills.

**Example 1:** `360 4 0` → 360 / 4 = `90`. The starter crashes.

Why this example? It is the first sample, and it has `absent` = 0. This is the test that shows the crash.

**Example 2:** `600 5 2` → 600 / 5 = `120`. The starter prints 600 / 2 = `300`.

Why this example? It does not crash, but it is still wrong. It proves the bug is the choice of variable, not only the zero.

**Example 3:** `50 5 5` → 50 / 5 = `10`. The starter also prints `10`.

Why this example? Here `absent` equals `people`, so the buggy line gives the right answer by luck. A program can pass some tests and still be wrong. That is why the judge runs many tests.

**Example 4:** `720 6 3` → 720 / 6 = `120`. Dividing by `people + absent` gives 720 / 9 = `80`.

Why this example? It catches a tempting half-fix, which we look at below.

**Observations.**

- The share belongs to the people who ate. The members who went home do not pay.
- `people` is at least 1, so `total / people` can never divide by zero.
- `absent` is extra information. The right program reads it and does not use it.

The method, for a crash:

1. Run on the sample and read the error message.
2. Find the line: every `/` in the code is a suspect.
3. Ask which value was zero, and why.
4. Fix one thing.
5. Run every sample again.

### Brute force

The brute force way is to forget the starter and write the program again from scratch. A very literal version hands out the bill like coins: in each round, every person who ate gets 1 rupee, until the money runs out. The number of rounds is the share.

```text
share ← 0
left ← total
WHILE left ≥ people:
    left ← left − people
    share ← share + 1
PRINT share
```

It gives the right answer, and it never divides at all. But it is slow, up to 100000 rounds when there is 1 person, and it is far more code than the problem needs. It also skips the real lesson: we never asked why the starter crashed.

### Optimal

The optimal way is a targeted fix. The error pointed at the only `/`. We asked "why is `absent` zero?" The answer is: because nobody went home, which is normal. So zero is a fine value for `absent`. The real mistake is dividing by `absent` at all. Change one word:

```text
share ← total / people
PRINT share
```

Run both samples: `90` and `120`. Both match.

**A wrong turn.** A common half-fix is `total / (people + absent)`. It no longer crashes, because `people` is at least 1. It even passes the first sample, where `absent` is 0. But on `600 5 2` it prints 600 / 7 = `85`, and on `720 6 3` it prints `80`. The members who went home did not eat, so they must not be in the division. **Lesson: making the crash go away is not the same as fixing the bug.**

**Another wrong turn.** Some learners change the input so that `absent` is never 0 when they test. The program "works" on their tests and crashes on the judge. Never change the test to fit the code.

## Writing The Solution

The fixed program is the starter with one word changed. Check these before you submit:

- Is the division `total / people`, with nothing added to `people`?
- Did I run the sample with `absent` = 0, and the one with `absent` > 0?
- In JavaScript, did I check that the output is a number and not `Infinity`?
- Did I keep reading all 3 numbers, even though `absent` is not used?

[[code-tabs]]

> **Note:** We still read `absent`, because it is in the input. If you skip it, the numbers would still be read correctly here, but in later problems skipping input often shifts every value after it.

## Testing / Reflection

Let us dry-run the fixed code on the sample `360 4 0`.

[[visual:tiffin-share-dry-run]]

| Step | total | people | absent | share | printed |
|---|---|---|---|---|---|
| read | 360 | 4 | 0 | – | – |
| divide | 360 | 4 | 0 | 90 | – |
| print | 360 | 4 | 0 | 90 | `90` |

**What is the time complexity?** O(1) for the fixed program: one division. The brute force is O(total / people), because it runs one round per rupee of the share.

**What is the space complexity?** O(1). Four whole numbers.

**Interesting observations.**

- The error told us where to look, but not what to do. The question "why is this zero?" told us what to do.
- A wrong program can be right on some tests by luck, like `50 5 5`.
- The same bug looks different in each language: a crash in C++, Java, C and Python, and a strange `Infinity` in JavaScript.

**Common mistakes.**

- Dividing by `people + absent`.
- Testing only inputs where `absent` is not 0.
- Trying to hide the crash instead of asking why the value is zero.
- Swapping the order when reading, so a different number lands in the variable you divide by.

**Related problems.** Try `debug-line-left` (a Wrong Answer from extra output), then `two-bugs-fee-slip` (one program, 2 bugs to find).

**Interview follow-up.** "What if the share might not be a whole number?" Then you must decide how to round, and in C++ or Java `total / people` would drop the part after the point. You will meet that in a later stage, with decimals.

> **Note:** In your mistake diary, write: "divided by the wrong variable". Next to it, write the question to ask every time you see a crash: why is this value zero?

**Read the error, find the `/`, ask why the value is zero, choose the right variable, run every sample again.**
