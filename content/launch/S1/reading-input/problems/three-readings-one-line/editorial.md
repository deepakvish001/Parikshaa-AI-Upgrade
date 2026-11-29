## Problem

**A water tank sensor in Sonpur village sends 3 readings a day: morning, noon and evening. Each reading is on its own line. Read all 3 and print them on one line, with one space between them.**

```text
Input:  4200
        3900
        5100
Output: 4200 3900 5100
```

This time the starter is empty. You write the reads yourself. That is the whole point of the problem.

## Understand The Problem

Start with the Input section of the statement, because in this chapter it tells you what code to write.

**Input.** 3 lines. Each line has one whole number.

- What is each value? A reading in litres: `morning`, then `noon`, then `evening`.
- How small can a reading be? **0.** An empty tank is a real reading.
- How big can it be? **10^6**, that is 1000000.

**Output.** One line: the 3 readings in the same order, with one space between them.

**Process.** None. Read 3 numbers, print 3 numbers. The only change is the layout: the numbers come in on 3 lines and go out on 1 line.

Turn the format into reads with a small table. One row per value, in the order of the statement:

| Value | Type (from constraints) | C++ | Java |
|---|---|---|---|
| morning | 0 to 10^6, fits in `int` | `cin >> morning;` | `in.nextInt()` |
| noon | 0 to 10^6, fits in `int` | `cin >> noon;` | `in.nextInt()` |
| evening | 0 to 10^6, fits in `int` | `cin >> evening;` | `in.nextInt()` |

> **Note:** The largest `int` is 2147483647. The largest reading is 1000000, far below it. So `int` is enough here. Always do this check before you pick a type.

Here is the shape of the solution:

```text
READ morning, noon, evening     (3 numbers, in this order)
PRINT morning, " ", noon, " ", evening
```

## Coming Up With The Solution

Let us try some inputs by hand.

**Example 1:** `4200`, `3900`, `5100` on 3 lines → `4200 3900 5100`

Why this example? It is the first sample and a normal day. It shows the main idea: 3 lines in, 1 line out.

**Example 2:** `0`, `1000000`, `250` → `0 1000000 250`

Why this example? It is the second sample. It has the smallest and the largest reading. A 0 must still be printed; it is not "nothing".

**Example 3:** `7`, `7`, `7` → `7 7 7`

Why this example? All 3 values are the same. A program that mixed up the order would still pass this test. So same-value tests are weak, and we need tests with different values too.

**Example 4:** `1000000`, `0`, `1` → `1000000 0 1`

Why this example? The values go down and then up. If you read them in the wrong order, the output changes. This kind of test catches order bugs.

We will follow Example 1 in the dry run, because it is the first sample.

**Observations.**

- A number read skips spaces **and** newlines in front of the number. So `cin >> a >> b >> c` reads `4200 3900 5100` on one line and also 3 numbers on 3 lines. The line breaks do not matter. Only the order matters.
- The output is the input in the same order. So the reads must be in the statement's order, and so must the prints.
- There is no text line to read here, only numbers. So the getline trap from the lesson does not apply. You will meet it in `number-then-line`.

### Brute force

The most literal way follows the layout of the input. It reads line 1 as text, then line 2, then line 3. It cuts the newline off each one, and then joins the 3 pieces with spaces.

```text
first ← line 1, newline removed
second ← line 2, newline removed
third ← line 3, newline removed
PRINT first + " " + second + " " + third
```

This works, but it never makes a number. If the next problem asked for the total water of the day, you would have to turn the text into numbers anyway. It also depends on the exact layout: one value per line, no extra spaces.

### Optimal

Read 3 numbers with the normal number read and print them:

```text
morning ← read int
noon ← read int
evening ← read int
PRINT morning, " ", noon, " ", evening
```

**A wrong turn.** In Python, many learners write `morning, noon, evening = map(int, input().split())`. That line says: "all 3 numbers are on the first line". But `input()` reads only the first line, `4200`. The split gives 1 value, the unpacking wants 3, and Python stops with a `ValueError`. The judge says Runtime Error. **Lesson: a line read reads one line. Check how many lines the values are spread over.**

**Another wrong turn.** In JavaScript, a learner reads the whole input and writes `split(" ")`. But the values are separated by newlines, not spaces. So the text stays one piece, and `Number` of that piece is `NaN`. The program prints `NaN undefined undefined`: Wrong Answer. The fix is `split(/\s+/)`, which splits on any space or newline.

> **Note:** C++ `cin >>`, Java `nextInt()` and C `scanf("%d")` all skip newlines on their own. That is why the C++ and Java code does not care about lines at all.

## Writing The Solution

Check these before you submit:

- Do I read exactly 3 numbers, in the order morning, noon, evening?
- Is each one an `int` (enough for 10^6)?
- Do I print all 3 on **one** line, with exactly one space between them?
- Did I avoid printing any message like "Enter readings"? The judge would see it as part of the answer.
- In Python, did I read all the input and not just the first line?

[[code-tabs]]

> **Note:** In C++ you could also write `cin >> morning >> noon >> evening;` in one line. It reads the same 3 numbers in the same order. The code tabs use 3 separate reads so that each read shows up in the dry run.

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:readings-dry-run]]

| Step | morning | noon | evening | printed |
|---|---|---|---|---|
| read-morning | 4200 | – | – | – |
| read-noon | 4200 | 3900 | – | – |
| read-evening | 4200 | 3900 | 5100 | – |
| print | 4200 | 3900 | 5100 | `4200 3900 5100` |

Look at the reading finger in the input. After the first read it stands just after `4200`, before a newline. The second read skips that newline and takes `3900`. The finger only moves forward, so the reads come out in input order.

**What is the time complexity?** O(1). We read 3 numbers and print 3 numbers, whatever their values.

**What is the space complexity?** O(1): 3 `int` boxes.

**Interesting observations.**

- The same C++ code works for `4200 3900 5100` on one line and for 3 lines. The reader does not see lines, only pieces.
- Python's `input()` and JavaScript's `split(" ")` do see lines and spaces. That is where line bugs come from.
- A test with 3 equal values cannot catch an order bug. Good tests use different values.

**Common mistakes.**

- Reading only the first line in Python.
- Splitting on `" "` instead of any whitespace in JavaScript.
- Printing each value on its own line, which copies the input layout instead of the asked one.
- Printing two spaces, or a comma, between values.

**Related problems.** Next, `name-and-age-line` reads a word and a number from one line. After that, `values-across-lines` mixes values on one line and values on new lines.

**Interview follow-up.** What if the 3 readings were all on one line, like `4200 3900 5100`? The C++, Java and C code works with no change. The Python code also works, because it uses `sys.stdin.read().split()`. Only a line-based read would need a change.

> **Note:** For numbers and words, think in pieces, not lines. Count the values and read them in order.

**Read every value in the order of the statement; for numbers, the line breaks do not matter.**
