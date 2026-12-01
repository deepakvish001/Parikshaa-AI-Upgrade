## Problem

**For each box of width `w` and height `h`, print a frame of `#` with `.` inside: full rows on top and bottom, hollow rows between them. Build it from three void functions: `printFullRow`, `printHollowRow` and `printBox`.**

```text
Input          Output
2              #####
5 4            #...#
1 3            #...#
               #####
               #
               #
               #
```

The first box is 5 wide and 4 tall: a full row, 2 hollow rows with 3 dots each, and a full row. The second box is only 1 wide, so each of its 3 lines is a single `#`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. In pattern problems the questions are about the **smallest sizes**, because that is where a picture that looks right on paper breaks.

Let's break the statement into its **key parts**:

- We get `t` **boxes**, each with a width `w` and a height `h`.
- A box is **exactly `h` lines**, and each line is **exactly `w` characters**.
- The **top and bottom rows are full** of `#`.
- Every row **between** them is **hollow**: `#`, dots, `#`.
- Boxes come **one after another**, with no blank line.
- The problem asks for **three functions**, all void. Each prints, none returns a value.

Before any logic, let's write the shape of the code:

```cpp
void printFullRow(int w) {
    // print w '#' and a new line
}

void printHollowRow(int w) {
    // print '#', w - 2 dots, '#' and a new line
}

void printBox(int w, int h) {
    // full row, hollow rows, full row
}
```

We don't know the bodies yet. But we know that `printBox` is the boss, and it hands each line to a helper.

### Questions about the sizes

- Can `w` be 1? **Yes**. Then a line has room for only one `#`.
- Can `h` be 1? **Yes**. Then the top row and the bottom row are the same row.
- Can `h` be 2? **Yes**. Then there is no room for a hollow row.
- How big can they be? **Up to 40 each.**

> **Note:** These questions look tiny, but each one changes the code. A solution that ignores them passes the big boxes and fails the small ones.

### Questions about the output

- No spaces and no blank lines anywhere.
- The number of dots in a hollow row is `w - 2`, never negative.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
4 3   ->  ####
          #..#
          ####
```

**Why this example?** It is the simplest box that has all three parts: a top row, one hollow row and a bottom row.

```text
3 1   ->  ###
```

**Why this example?** The height is 1. There is no separate bottom row, so a solution that always prints a bottom row prints `###` twice.

```text
1 3   ->  #
          #
          #
```

**Why this example?** The width is 1. A hollow row must be one `#`, but "wall, dots, wall" gives two walls: `##`.

We will use the first box of the sample, `5 4`, for our hand run. It is small enough to hold in your head, and it has two hollow rows, so we see the middle loop run more than once.

Some observations:

- A box has only **two kinds of lines**: full and hollow. That is why we need exactly two helpers.
- A box of height `h` has **1** top row, **`h - 2`** hollow rows and **1** bottom row, as long as `h ≥ 2`.
- When `h = 1`, `h - 2` is negative, so there are no hollow rows, and the bottom row must be skipped.

### Brute force

The most direct idea: look at **every cell** on its own. The cell in row `r` and column `c` (counting from 0) is `#` if it is on the edge, else `.`:

```python
for r in range(h):
    line = ""
    for c in range(w):
        if r == 0 or r == h - 1 or c == 0 or c == w - 1:
            line += "#"
        else:
            line += "."
    print(line)
```

This is correct for every size, even `1 1`, because the edge test handles them by itself. But it asks four questions for every cell, and it hides the shape of the box. The problem wants us to practise **splitting a job into functions**, so let's do that.

### Optimal

Let's write each helper for one kind of line. In Python, `"#" * w` repeats `#` exactly `w` times; in C++ or Java it is a small `for` loop that prints `#` `w` times.

```python
def print_full_row(w):
    print("#" * w)


def print_hollow_row(w):
    if w == 1:
        print("#")
    else:
        print("#" + "." * (w - 2) + "#")
```

Now the boss. It prints the top row, then the middle rows numbered `2` to `h - 1`, then the bottom row only if there is one:

```python
def print_box(w, h):
    print_full_row(w)
    for row in range(2, h):
        print_hollow_row(w)
    if h >= 2:
        print_full_row(w)
```

Let's run it by hand on `5 4`, starting from the first line:

- `print_full_row(5)` prints `#####`.
- `row = 2`: `print_hollow_row(5)` prints `#`, `5 - 2 = 3` dots, `#`: `#...#`.
- `row = 3`: the same again, `#...#`.
- `row = 4` is not below `h = 4`, so the loop stops.
- Is `4 >= 2`? Yes, so `print_full_row(5)` prints `#####`.

That is 4 lines of 5 characters each, which is right.

> **Note:** Count lines before you trust a pattern: `1 + (h - 2) + 1 = h`. If your count is `h + 1` or `h - 1`, a loop bound is off by one.

A wrong turn worth seeing: the first version many people write is "print a full row, print the hollow rows, print a full row", with no `if`. It looks perfect on `5 4`. On `3 1` it prints `###` twice. **Lesson: when the top and the bottom can be the same thing, print it once. Always try the size 1 case of a pattern by hand.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `printFullRow` print exactly `w` characters and then a new line? Yes.
- Does `printHollowRow` print one `#` when `w = 1`, and `##` when `w = 2`? Yes.
- Does the middle loop run `h - 2` times, and zero times when `h` is 1 or 2? Yes, from `2` up to `h - 1`.
- Is the bottom row printed only when `h ≥ 2`? Yes.
- No blank line between boxes? Yes, `main` just calls `printBox` again.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: which helper `printBox` calls, and which line appears.

[[visual:banner-dry-run]]

### What is the time complexity?

A box prints `w · h` characters and each one takes `O(1)`, so one box is `O(w · h)`. Over all boxes the time complexity is the total number of characters printed, at most `300 · 40 · 40 = 480000`. We cannot do better, because every character must be printed.

### What is the space complexity?

`O(1)` extra, or `O(w)` if a line is built before it is printed.

### Interesting observations

- The brute force and the optimal do the same amount of work. The win here is not speed, it is **clear code**: each function has one job, and a bug in a hollow row can only live in `printHollowRow`.
- The edge test `r == 0 or r == h - 1` in the brute force handles `h = 1` by itself, because then row `0` is also row `h - 1`. It is a good tool for checking the helper version.
- Many pattern problems become easy once you ask "how many kinds of lines are there?".

### Common mistakes

- Printing the bottom row when `h = 1`, so the box has 2 lines.
- Printing `##` in a hollow row when `w = 1`.
- Running the middle loop `h - 1` or `h` times instead of `h - 2`.
- Printing a blank line between boxes, or a space between characters.

### Edge cases our tests check

Width 1 with heights 1, 2, 5 and 40, heights 1, 2 and 3, width 2 (no dots), the largest box `40 40`, many boxes back to back, and inputs of 300 boxes.

### Interview follow-ups

- "Print a hollow box with a different letter on each side." Pass the character to the helper as a second parameter.
- "Print a box with a cross through the middle." Add a third kind of line, and a third helper.

**Reflection links a new idea to an old one: the nested loops of stage S1 patterns are still here, but each loop now lives in a function with a name that says what it prints.**
