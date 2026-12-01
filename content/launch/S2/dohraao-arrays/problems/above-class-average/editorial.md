## Problem

**We get `n` students, each with a name and a score. We must print, in input order, the names whose score is strictly above the class average, or `NONE`.**

```text
Input        Output
5            Riya Meera
Riya 72
Kabir 58
Meera 90
Dev 64
Anu 71
```

The total is 355 and the average is `355 / 5 = 71`. Riya (72) and Meera (90) are above it. Anu (71) is exactly on it, so she is not printed.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In a revision set the pattern is hidden in the words. "The class average" says a total first; "every student who" says a second walk with an `if`. Two passes over the same array.

Let's break the statement into its **key parts**:

- We get `n` **records**: a name and a score. We keep them in two arrays, or in a small struct.
- The **average** is `total / n`, and it may be a **fraction**.
- "Above" is **strict**: equal to the average is not above. This is important.
- Names come out in **input order**, on one line.
- If nobody is above, print **`NONE`**.

We write the whole program ourselves, so let's write its shape first:

```cpp
vector<string> aboveAverage(const vector<string>& names, const vector<long long>& marks, int n) {
    // pass 1: total of all marks
    // pass 2: keep each name whose mark is above total / n
    // return the kept names
}
```

### Questions about the scores

- Can a score be negative? **Yes**. Wrong answers take points away.
- Range? **-10^6 to 10^6.**
- How big can the total get? `2·10^4 · 10^6 = 2·10^10`. That is **more than an `int`** holds, so the total is a `long long`.

### Questions about the names

- What are they? **1 to 10 English letters.** We print them as they are.

### Questions about the output

- One line of names with single spaces, or the word `NONE`.
- When is it `NONE`? **Only when every score is equal**: otherwise the top score is above the average.

## Coming Up With The Solution

Let's look at a few examples first.

```text
Riya 72, Kabir 58, Meera 90, Dev 64, Anu 71   ->  Riya Meera
```

**Why this example?** The average is a whole number, 71, and Anu sits exactly on it. Only a strict comparison leaves her out.

```text
Sam -2, Tara -1, Uma -1                       ->  Tara Uma
```

**Why this example?** The total is -4, so the average is `-4 / 3 = -1.33...`, a negative fraction. Tara and Uma, with -1, are above it.

```text
Om 50, Gita 50                                ->  NONE
```

**Why this example?** Every score is the same, so nobody is above the average.

Some observations:

- We cannot decide about any student before we know the **total**, so we need two walks.
- The average can be a fraction, and fractions bring rounding. We would like to avoid them.
- `marks > total / n` is the same as **`marks · n > total`**, because `n` is positive. That uses only whole numbers.

### Brute force

Work out the average as a decimal number and compare each score with it:

```python
avg = sum(marks) / n
above = [names[i] for i in range(n) if marks[i] > avg]
```

With these limits a `double` is accurate enough, so this passes. But a decimal average is a habit that breaks easily: `0.1 + 0.2` is not exactly `0.3` in a computer, and with bigger numbers the last digits are lost. Exact whole-number maths is safer.

### Optimal

First pass: add every score into a 64-bit `total`. Second pass: a student is above the average exactly when `marks[i] · n > total`. Keep those names in a list, and print the list or `NONE`.

```python
total = 0
for i in range(n):
    total += marks[i]
above = []
for i in range(n):
    if marks[i] * n > total:
        above.append(names[i])
```

Let's run it by hand on the first sample, starting from index 0:

- Pass 1: `total = 72 + 58 + 90 + 64 + 71 = 355`.
- `i = 0`: `72 · 5 = 360 > 355`. Riya is kept.
- `i = 1`: `58 · 5 = 290`. Not above.
- `i = 2`: `90 · 5 = 450 > 355`. Meera is kept.
- `i = 3`: `64 · 5 = 320`. Not above.
- `i = 4`: `71 · 5 = 355`, and `355 > 355` is false. Anu is not kept.

We print `Riya Meera`, the expected output.

A wrong turn worth seeing: we write `long long avg = total / n` and compare `marks[i] > avg`. For the first sample it works. For the second sample C++ computes `-4 / 3 = -1`, because integer division **rounds toward zero**, and then `-1 > -1` is false: it prints `NONE` instead of `Tara Uma`. Another slip is `>=`, which prints Anu in the first sample. A third is an `int` total: with `2·10^4` scores near `10^6` it overflows and the answers become nonsense. **Lesson: when a comparison has a division in it, multiply across instead, and give the total 64 bits.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `total` a `long long` (Java `long`)? Yes.
- Is `marks[i] * n` worked out in 64 bits? Yes: `marks[i]` is a `long long`, so the product is too.
- Is the comparison strict, `>`? Yes.
- Do we print `NONE` when the list is empty? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the first pass builds the total, and the second pass tests each student against it.

[[visual:above-average-dry-run]]

### What is the time complexity?

Two walks over `n` students, so the time complexity is `O(n)`.

### What is the space complexity?

`O(n)` for the names and the scores, and `O(n)` at most for the list of names to print.

### Interesting observations

- Multiplying across turns a fraction problem into a whole-number problem. It works because `n > 0`, so the direction of `>` does not change.
- Integer division in C++ and Java rounds toward zero, while Python's `//` rounds down. For negative numbers they give different answers.
- The top scorer is always above the average unless everyone is equal, so `NONE` has exactly one cause.

### Common mistakes

- `>=` instead of `>`.
- An integer average: wrong for negative totals in C++ and Java.
- An `int` total or an `int` product `marks[i] * n`.
- Printing names in a different order than the input.

### Edge cases our tests check

One student (always `NONE`), every score equal, scores exactly on the average, negative totals with a fraction average, all scores at `-10^6` or `10^6`, `2·10^4` students with a total far beyond an `int`, and names of 1 and 10 letters.

### Interview follow-ups

- "Print the students below the average too." The same pass with `<`.
- "Print how many are above, not their names." A counter in place of the list.

**Reflection links a new idea to an old one: this is a sum in 64-bit followed by counting with an `if`, two traversal patterns in two passes, with the division moved to the other side.**
