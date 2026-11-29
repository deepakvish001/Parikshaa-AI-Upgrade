## Problem

**A milk machine sends 4 readings, but its loose cable scatters them: some on one line, blank lines in between, extra spaces. Read the 4 numbers and print them on one line, in order, with single spaces.**

```text
Input:
120 450

  300
75
Output:
120 450 300 75
```

This problem looks messy, but the fix is the calmest idea of the chapter: number reads do not care about lines at all.

## Understand The Problem

Make the reading table first.

| Value | Where | Type | Spaces? |
|---|---|---|---|
| a, b, c, d | anywhere, in this order | `int` (0 to 1000000) | they are single tokens |

- There are always exactly 4 numbers.
- Each is from 0 to 10^6, so `int` is more than enough.
- Between 2 numbers there can be spaces, newlines, or blank lines, in any mix.
- The statement does **not** say which line holds which number. It says only the **order**.

**Output.** One line: the 4 numbers in the same order, with exactly one space between 2 numbers.

> **Note:** A number read skips every space, tab and newline before the number. It does not count lines. So `cin >> a >> b >> c >> d` reads `120 450\n\n  300\n75` and `120\n450\n300\n75` in exactly the same way.

## Coming Up With The Solution

Let us try some inputs by hand.

**Example 1:** `120 450` / (blank) / `  300` / `75` → `120 450 300 75`

Why this example? It is the first sample. Line 1 holds 2 numbers, line 2 is blank, and line 3 starts with spaces. Every kind of mess appears at least once.

**Example 2:** `5000` / (blank) / (blank) / `0   999999` / (blank) / ` 42` → `5000 0 999999 42`

Why this example? It is the second sample. It has a 0, which must still be printed, and 3 spaces between 2 numbers on one line. The output always uses single spaces.

**Example 3:** `7 8 9` / `10` → `7 8 9 10`

Why this example? 3 numbers share a line. A program that takes only the first number of each line keeps `7` and `10` and loses `8` and `9`.

**Example 4:** `1` / `2` / `3` / `4` → `1 2 3 4`

Why this example? One number per line, the neat layout. A line-by-line program passes this one, which is why a neat test proves nothing.

We will follow Example 1 in the dry run.

**Observations.**

- The positions of the newlines carry no meaning here. Only the order of the 4 numbers matters.
- The output layout is fixed. We never copy the spaces or newlines of the input.

### Brute force

The most literal way walks the input one character at a time. When it sees a digit, it adds it to the current number. When it sees anything else after some digits, it closes that number.

```text
nums ← empty list, current ← ""
FOR each character ch in the input:
    IF ch is a digit: current ← current + ch
    ELSE IF current is not empty: add current to nums; current ← ""
IF current is not empty: add current to nums
PRINT nums[0], nums[1], nums[2], nums[3] with single spaces
```

It works. In fact, this is roughly what a number read does inside. But it is many lines, it uses a loop you have not met yet, and a mistake in it (forgetting the last number, for example) is easy to make.

### Optimal

Let the number reads do the skipping:

```text
a ← read int
b ← read int
c ← read int
d ← read int
PRINT a, " ", b, " ", c, " ", d
```

In Python and JavaScript, read the whole input and split it on **all** whitespace: `sys.stdin.read().split()` or `split(/\s+/)` with empty pieces removed. That gives the 4 tokens, whatever the layout.

**A wrong turn.** Many learners think they must read line by line. They take each line and read the first number from it. On Example 1 this gives `120`, then line 2 is blank, then `300`, then `75`, and `450` is lost. The output `120 300 75` has only 3 numbers. **Lesson: reading line by line is the wrong tool for numbers; the line breaks are not part of the data.**

**Another wrong turn.** In C++ a learner reads 4 lines with `getline` and turns each one into a number with `stoi`. A blank line has no number, so `stoi` throws an exception and the program crashes. Java does the same with `Integer.parseInt(in.nextLine())`: the line `120 450` is not one number, so it throws too.

> **Note:** In C, `scanf("%d %d %d %d", ...)` works for the same reason: `%d` skips all whitespace before the number, newlines included.

## Writing The Solution

Check these before you submit:

- Did I read exactly 4 numbers, with number reads, not line reads?
- Did I read them in the input order: a, b, c, d?
- Is there exactly one space between 2 numbers in the output, and nothing at the start?
- Did I print a 0 as `0`, not skip it?
- In Python and JavaScript, did I split on all whitespace and drop empty pieces?

[[code-tabs]]

> **Note:** Our Java `In` box works the same way: `in.nextInt()` moves past blank lines on its own until it finds the next number. You never need `nextLine()` for numbers.

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:scatter-dry-run]]

| Step | a | b | c | d | printed |
|---|---|---|---|---|---|
| read-a | 120 | – | – | – | – |
| read-b | 120 | 450 | – | – | – |
| read-c | 120 | 450 | 300 | – | – |
| read-d | 120 | 450 | 300 | 75 | – |
| print | 120 | 450 | 300 | 75 | `120 450 300 75` |

Notice the read-c row. Between `450` and `300` the reader skipped a newline, a whole blank line, and 2 spaces. None of that shows in the table, because none of it matters.

**What is the time complexity?** O(L), where L is the length of the input. The reader looks at each character once, and the input is short.

**What is the space complexity?** O(1): 4 `int` variables. In Python and JavaScript the split list has 4 items, still constant.

**Interesting observations.**

- The same reads work for every layout. That is why problem statements can say "the numbers are given in one or more lines".
- Neat tests (one number per line) hide line-by-line bugs. Messy tests show them.
- Lines matter only when a value can contain spaces. Numbers never do.

**Common mistakes.**

- Reading line by line and keeping only one number per line.
- Using `getline` and `stoi` (or `nextLine()` and `parseInt`) for numbers.
- Copying the input's spaces and newlines into the output.
- In Python, `input().split()` reads only one line, so numbers on later lines are missed.

**Related problems.** Go back to `three-readings-one-line`, where 3 readings sit one per line. Then try `char-then-number`, where a letter and a number share one line and need 2 different reads.

**Interview follow-up.** What if the input had 4 numbers and then a city name with spaces on the last line? The number reads still skip everything. But the line read for the city must first skip the newline after the 4th number: `getline(cin >> ws, city)` in C++.

> **Note:** For numbers and single words, think in **tokens**, not lines. Switch to lines only when a value can contain spaces.

**Number reads skip spaces, newlines and blank lines, so read the 4 values in order and let the layout of the input go.**
