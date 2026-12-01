## Problem

**We get `n`. We must print a staircase of `n` rows: row `i` has `n - i` spaces and then `i` characters `#`, with no spaces after the last `#`. Write the function `staircase(n)`, which returns the whole picture as one string.**

```text
Input     Output
4            #
            ##
           ###
          ####
```

Row 1 has 3 spaces and 1 `#`. Row 4 has no spaces and 4 `#`. Every row ends at the same right edge, like boxes leaning on a wall.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For a picture problem, draw the smallest cases on paper first and count every character. The formula comes from the counting.

Let's break the statement into its **key parts**:

- We get **one number** `n`, from 1 to 900.
- We print **`n` rows**, from the top (row 1) to the bottom (row `n`).
- Row `i` has **`n - i` spaces** and then **`i` characters `#`**.
- **No spaces at the end** of a row. The `#` are always the last characters.
- The function **returns one big string**, and the program prints it **once**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
string staircase(int n) {
    string out;
    // for each row i: add the spaces, the '#', and '\n'
    return out;
}
```

We don't know the exact loop yet. But we know what goes in (one number), what comes out (one string with `n` rows), and that each row is "some spaces, then some `#`".

### Questions about the input

- Can `n` be 1? **Yes.** Then the picture is one `#` with no spaces.
- Can `n` be 0? **No.**
- What is the biggest `n`? **900.**

### Questions about the output

- How wide is every row? **`n` characters**: `n - i` spaces plus `i` characters `#`.
- How big is the whole output for `n = 900`? Each row is 900 characters and a new line, so about **810000 characters**.

> **Note:** 810000 characters is big. In Java, `s += "#"` on a String copies the whole string each time, and for a string this long that is far too slow. Use a `StringBuilder`. In C++, `out += '#'` is fine, but `out = out + '#'` copies everything again.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 1   ->  #
```

**Why this example?** The smallest case. It shows that row `n` has no spaces at all, because `n - n = 0`.

```text
n = 2   ->   #
            ##
```

**Why this example?** The first case where the spaces matter. A left-aligned picture would print `#` and `##` instead, and that is wrong.

```text
n = 4   ->     #
              ##
             ###
            ####
```

**Why this example?** Big enough to see the pattern: the spaces go 3, 2, 1, 0 while the `#` go 1, 2, 3, 4.

We will hand run `n = 4`. It has four different rows, and it fits in our head.

Some observations:

- On every row, spaces plus `#` is `(n - i) + i = n`. That is why the right edge is straight.
- The number of `#` on a row is the row number. So rows must be counted **from 1**, not from 0.
- Each row is independent: we can build it from `i` and `n` alone.

### Brute force

One idea: make a grid of `n` by `n` cells, all spaces. On row `i`, paint `#` in every column `j` with `j >= n - i`. Then print each row, cutting the spaces off its right end.

```python
grid = [[" "] * n for _ in range(n)]
for i in range(1, n + 1):
    for j in range(n):
        if j >= n - i:
            grid[i - 1][j] = "#"
```

This is correct. But it keeps a whole grid in memory and checks a condition for every cell. We already know exactly how many spaces and `#` each row has, so we do not need the grid.

### Optimal

Build the answer row by row. For row `i`: add `n - i` spaces, then `i` characters `#`, then a new line. All of it goes into one string.

```python
def staircase(n):
    out = []
    for i in range(1, n + 1):
        gap = n - i
        row = " " * gap + "#" * i
        out.append(row)
    return "\n".join(out) + "\n"
```

In C++, `string row(gap, ' ')` makes `gap` spaces and `row.append(i, '#')` adds `i` characters `#`. In Java, two small loops `append` to a `StringBuilder`.

Let's run it by hand on `n = 4`, starting from row 1:

- `i = 1`: `gap = 3`. The row is three spaces and `#`.
- `i = 2`: `gap = 2`. The row is two spaces and `##`.
- `i = 3`: `gap = 1`. The row is one space and `###`.
- `i = 4`: `gap = 0`. The row is `####`.

Every row is 4 characters wide, so the picture is right. The four rows are joined with new lines and printed once.

A wrong turn worth seeing: a loop `for (i = 0; i < n; i++)` with `i` characters `#` on row `i`. For `n = 4` it prints an empty first row and only `###` at the bottom. **Lesson: when a count comes from the row number, check the first and the last row before you trust the loop.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `i` go from 1 to `n`, both included?
- Is the number of spaces `n - i`, so the last row has none?
- Is there nothing after the last `#` except the new line?
- Is everything added to one string with `+=` or a `StringBuilder`, and printed once?

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the gap for each row, and the row it makes.

[[visual:staircase-dry-run]]

### What is the time complexity?

The output has `n` rows of `n` characters, so about `n^2` characters, and we write each one once. The time complexity is `O(n^2)`, which is the size of the output itself. No program can print 810000 characters in less work than that.

### What is the space complexity?

`O(n^2)` for the answer string, since we build the whole picture before printing it.

### Interesting observations

- The formula came from counting small cases, not from guessing.
- "Spaces plus `#` equals `n`" is the check that every row ends at the same edge.
- This problem is mostly about output: one string, built fast, printed once.

### Common mistakes

- No spaces at all, which gives a left-aligned picture.
- Counting rows from 0, which gives an empty first row.
- Swapping the counts, which draws the staircase upside down.
- In Java, building the picture with String `+=`, which copies the whole string each time.
- Printing each character with its own print call, or ending lines with `endl`.

### Edge cases our tests check

`n = 1`, 2 and 3, odd and even `n`, `n` with two digits, medium sizes, and the biggest pictures, `n = 897` to `900`.

### Interview follow-ups

- "Print it upside down." Row `i` gets `i - 1` spaces and `n - i + 1` characters `#`.
- "Print a pyramid." Row `i` gets `n - i` spaces and `2i - 1` characters `#`.

**Reflection links a new idea to an old one: each row is "repeat a character k times", which we already know, and the only new part is to build all rows in one string and print it once.**
