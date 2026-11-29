## Problem

**Two students on bench 1 and bench 2 change places. The roll numbers are already in `bench1` and `bench2`. Swap the two variables with a `temp` variable and print `bench1 bench2`.**

```text
Input:  12 37
Output: 37 12
```

Before the swap, bench 1 holds 12 and bench 2 holds 37. After the swap, bench 1 holds 37 and bench 2 holds 12.

## Understand The Problem

This looks too easy. That is exactly why it is useful: it shows how assignment really works, one step at a time.

**Input.** One line with two whole numbers. The starter has already read them into `bench1` and `bench2`.

- Can a roll number be 0? **No.** Each is from 1 to 1000.
- Can the two numbers be equal? **No.** They are two different students.
- Does `int` hold them? **Yes.** 1000 is far below 2147483647.

**Output.** One line: the new value of `bench1`, one space, the new value of `bench2`.

**Process.** The task asks for a real swap. After your code runs, the variable `bench1` must hold the other number. Printing in a clever order is not the lesson here. Changing the boxes is.

> **Note:** A variable is a box that holds one value at a time. When you write `bench1 = bench2`, the old value of `bench1` is gone for good. Keep this picture in your head for the whole problem.

Here is the shape of the solution before we know the details:

```text
READ bench1, bench2      (already done by the starter)
SWAP bench1 and bench2
PRINT bench1, " ", bench2
```

The only real question is how to write the middle line.

## Coming Up With The Solution

Let us try a few inputs by hand.

**Example 1:** `12 37` → `37 12`

Why this example? It is the sample. It shows the normal case: two small numbers that change places.

**Example 2:** `1 1000` → `1000 1`

Why this example? It uses the smallest and the largest roll numbers. The output line becomes longer, but the steps stay the same.

**Example 3:** `8 3` → `3 8`

Why this example? It is the test that catches both wrong ideas below. The 2-step swap prints `3 3`, and printing in the old order prints `8 3`.

**Example 4:** `7 70` → `70 7`

Why this example? One number looks like the start of the other. It reminds you that the space between them matters, and that the judge compares the whole line.

We will follow Example 1 in the dry run, because it is the sample you can see.

**Observations.**

- After the swap, each variable holds the value the other one had before.
- A box keeps only its latest value. So one of the two old values must be copied somewhere before it is overwritten.
- No decisions and no loops are needed. The work is a fixed number of steps.

### Brute force

The most literal way does not change the variables at all. Put the two numbers in a list of 2 seats, then build the new seating by reading the list from the other end.

```text
seats ← [bench1, bench2]
after ← [seats[1], seats[0]]
PRINT after[0], " ", after[1]
```

This prints the right line. But it avoids the real skill. In a bigger program, later lines will use `bench1` and expect the new number in it. A list trick that only prints the answer does not help them. We want the boxes themselves to change.

### Optimal

Here is the first idea almost everyone tries:

```text
bench1 ← bench2
bench2 ← bench1
```

**A wrong turn.** Follow it with `12 37`. After the first line, `bench1` is 37. The 12 is gone. The second line copies `bench1` into `bench2`, but `bench1` is already 37. So both boxes hold 37, and the program prints `37 37`. The lesson: **an assignment destroys the old value, so save it before you overwrite it.**

The fix is a third box. Think of the real classroom. The row is narrow, so the two students cannot pass each other. One student first steps out into the aisle. The other moves across. Then the first one sits down. The aisle is `temp`.

```text
temp   ← bench1      (keep a copy of 12)
bench1 ← bench2      (bench1 becomes 37)
bench2 ← temp        (bench2 gets 12 back)
PRINT bench1, " ", bench2
```

Each line reads one box and writes one box. Nothing is lost, because the only value that gets overwritten (12 in `bench1`) was copied first.

**Another wrong turn.** Some learners swap correctly and then print `bench2` first, because the expected output "looks reversed". That flips the answer back to `12 37`. After a real swap, you print the variables in their normal order: `bench1`, then `bench2`.

> **Note:** The order of the 3 lines matters. If you write `bench1 = bench2` before `temp = bench1`, then `temp` saves 37, not 12, and you are back to the wrong answer. Always save first.

## Writing The Solution

If the trace and the pseudocode are clear, the code is 3 short lines plus a print. Check these before you submit:

- Is the first line of the swap `temp = bench1`, before anything else changes?
- Does `bench2` get its value from `temp`, not from `bench1`?
- Do I print `bench1` first and `bench2` second, after the swap?
- Is there exactly one space between the two numbers?
- In C++ and Java, did I declare `temp` with a type, `int temp = bench1;`, only once?

[[code-tabs]]

> **Note:** In Python you may later see `bench1, bench2 = bench2, bench1`. It works, but it hides the temp box from you. Learn the 3-step version first. C++ and Java interviews expect you to write it by hand.

## Testing / Reflection

Let us dry-run the code on the sample `12 37`.

[[visual:bench-swap-dry-run]]

| Step | bench1 | bench2 | temp | printed |
|---|---|---|---|---|
| read | 12 | 37 | – | – |
| `temp = bench1` | 12 | 37 | 12 | – |
| `bench1 = bench2` | 37 | 37 | 12 | – |
| `bench2 = temp` | 37 | 12 | 12 | – |
| print | 37 | 12 | 12 | `37 12` |

Look at the third row. For one moment both benches hold 37. This is exactly where the 2-step swap stops, and it is why that version prints the same number twice. In our version, `temp` still has 12, so the last line can put it back.

**What is the time complexity?** O(1). The program does 3 assignments and 1 print, whatever the numbers are.

**What is the space complexity?** O(1). We use one extra box, `temp`.

**Interesting observations.**

- `temp` still holds 12 at the end. That is fine. It was only a helper, and we never print it.
- Swapping twice gives back the original order. That is why the "print in reverse" mistake looks like no swap at all.
- The same 3-step pattern works for any type: two names, two chars, two prices.

**Common mistakes.**

- The 2-step swap, which prints one number twice.
- Saving the wrong variable in `temp`, or saving it after it has changed.
- Swapping and then also printing in reverse order.
- Writing `int bench1 = bench2;` in C++ or Java, which tries to make a new box with the same name.

**Related problems.** Next try `update-the-score` (one box, printed before and after it changes), then `rotate-three-seats` (three boxes, one temp).

**Interview follow-up.** Can you swap two whole numbers without a third variable? There are arithmetic tricks, but they can overflow and they are hard to read. In real code, the temp version is the clear and safe answer, and you can say so.

> **Note:** Fill a trace table on paper for every assignment problem in this chapter: one row per line, one column per variable. It catches lost values before the judge does.

**A swap is three moves: save, move, restore. Never overwrite a value you still need.**
