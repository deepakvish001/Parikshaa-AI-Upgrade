## Problem

**You get `n` whole numbers, some of them negative. Print them all on one line, joined by a comma and a space, with nothing after the last number. Write the function `joinWithCommas(values)` that returns this line.**

```text
Input                Output
5                    120, -45, 0, 300, -7
120 -45 0 300 -7
```

There are five numbers, so there are four gaps between them. Each gap gets `, `. The line ends right after `-7`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the questions are about the exact characters of the output, and one wrong character makes the whole answer wrong.

Let's break the statement into its **key parts**:

- We get `n`, then **`n` numbers on one line**.
- We print **one line**: the numbers in the **same order**.
- Between two numbers we put **exactly two characters: a comma, then a space**.
- **Nothing comes after the last number.** This is the important part.

Before any logic, let's write the shape of the code we will fill in:

```cpp
string joinWithCommas(const vector<int>& values) {
    // return the values joined by ", "
}
```

We know what goes in (a list of numbers) and what comes out (one string). We don't know the body yet.

### Questions about the numbers

- Can a number be negative? **Yes**. A loss is negative, like `-45`.
- Can a number be zero? **Yes**.
- How many numbers? **1 to 100000.**
- How big? **Between -100000 and 100000.** This fits in an `int`.

### Questions about the output

- How long can the line be? **Up to about 900000 characters.** That is long, so how we build it matters.
- What if `n` is 1? **Then there is no gap**, and we print only the number.

> **Note:** "How long can the output be?" is a real question. A short output can be built any way. A long one needs a fast way to grow a string, which is the lesson of this chapter.

## Coming Up With The Solution

Let's look at a few examples first.

```text
3 7 9        ->  3, 7, 9
```

**Why this example?** It is the simplest case: small positive numbers. We see that 3 numbers give 2 separators.

```text
-5 0 -100000 ->  -5, 0, -100000
```

**Why this example?** It has negatives and a zero. The minus sign is part of the number text, so the space comes before the minus sign: `, -5`.

```text
42           ->  42
```

**Why this example?** Only one number, so no separator at all. Any code that always adds a separator fails here.

Some observations:

- **The number of separators is `n - 1`**, one less than the number of values.
- A separator belongs **between** two values. So we can attach it to every value **except the first** one.
- Each number becomes text: `to_string` in C++, `append` of an `int` in Java, `str` in Python.

### Brute force

The first idea many people have: add every number and then `, ` after it. At the end, cut the last two characters off.

```python
r = ""
for x in values:
    r += str(x) + ", "
r = r[:-2]
```

This is correct for `n >= 1`. But it is easy to forget the cut, and the cut itself makes one more copy of the string. It is also fragile: if the separator changes length, you must remember to change `-2`.

### Optimal

Let's turn the observation into a rule: **before every value except the first, add `, `**. Then nothing is ever added after the last one, so there is nothing to cut.

```python
def join_with_commas(values):
    r = ""
    for i in range(len(values)):
        if i > 0:
            r += ", "
        r += str(values[i])
    return r
```

Let's run it by hand on `12 -5 0`, starting from index 0:

- `i = 0`: no separator. `r = "12"`.
- `i = 1`: `i > 0`, add `, `, then `-5`. `r = "12, -5"`.
- `i = 2`: add `, `, then `0`. `r = "12, -5, 0"`.

The line ends with `0`. Good.

Now the speed. In C++, `r += x` adds at the end of the same string, usually without copying. But **`r = r + x` builds a new string and copies all of `r` each time**. With 100000 numbers that is a lot of copying. In Java, a `String` can never change, so `+=` on a `String` also copies the whole thing each time. That is why Java uses a **`StringBuilder`**: `append` adds at the end, and `toString()` makes the final string once.

> **Note:** Test the slow way once on your own computer with `n = 100000`. Feeling the wait is the best way to remember the rule: never `s = s + ...` in a loop.

A wrong turn worth seeing: a learner writes `r += str(x) + ", "` in the loop and forgets the cut. The output looks right on screen, but the line ends with `, `. The judge compares every character, so this is **Wrong Answer**. **Lesson: when the output has separators, decide first who owns each separator. Here every value except the first owns the one before it.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the separator exactly `, ` (comma, then space)? Yes.
- Does `n = 1` give just the number? Yes, the `if` never runs.
- Do we build with `+=` in C++ and a `StringBuilder` in Java? Yes.
- Do we print one new line at the end? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in deciding where each separator goes.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each number added and how the line grows.

[[visual:join-commas-dry-run]]

### What is the time complexity?

Each number is turned into text and added at the end once. Adding at the end does not copy what is already there, so the time complexity is `O(n)` in the length of the output.

### What is the space complexity?

`O(n)` for the finished line, which we must hold before printing.

### Interesting observations

- "Put the separator before every item except the first" works for any separator: `, ` or ` - ` or a new line.
- The slow way and the fast way print the same text. Only the time changes, so a sample test never shows the difference. Only a big test does.
- Python's `", ".join(...)` does exactly this job in one call.

### Common mistakes

- A trailing `, ` after the last number.
- Joining with `,` only and forgetting the space.
- Writing `" ,"` (space before comma) by mistake.
- Building a long Java `String` with `+=` in a loop.

### Edge cases our tests check

One number, two numbers, all zeros, all negative, the smallest and largest values, and 100000 numbers that make a line of almost 900000 characters.

### Interview follow-ups

- "How would you print the list as `[12, -5, 0]`?" Add `[` first and `]` at the end; the middle is the same.
- "How would you join words instead of numbers?" The same loop, without the number-to-text step.

**Reflection links a new idea to an old one: a separator between items is the same idea as a fence post between two fence pieces, always one fewer than the pieces.**
