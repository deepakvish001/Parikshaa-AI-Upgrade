## Problem

**Fill an array `sq` of size `n` so that box `i` holds `(i + 1) × (i + 1)`, using 64-bit numbers. Then answer `q` questions "how many students are in block `k`?" by reading box `k - 1` of the table.**

```text
Input          Output
5 3            9
3 1 5          1
               25
```

The table for `n = 5` is `1 4 9 16 25`. Block 3 is in box 2, which holds `9`. Block 1 is in box 0, which holds `1`. Block 5 is in box 4, which holds `25`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "How big can the answer get?" is the question that picks the data type here.

Let's break the statement into its **key parts**:

- We get `n`, the **number of blocks**, and `q`, the **number of questions**.
- We **fill a table once**: box `i` gets the size of block `i + 1`.
- Each question is a **block number `k`**, counted **from 1**. We answer from the table, not by a new calculation.
- **Blocks start at 1, boxes start at 0.** This is the line that decides `k - 1`.

Before any logic, let's write the shape of the code we will fill in:

```cpp
void fillSquares(vector<long long>& sq) {
    // box i gets (i + 1) * (i + 1)
}

long long kthSquare(const vector<long long>& sq, int k) {
    // read the answer for block k
}
```

We don't know the bodies yet. But we know that `fillSquares` changes the array it gets (so it takes `vector<long long>&`), and that `kthSquare` only reads one box.

### Questions about the blocks

- How many blocks? **From 1 to 10^5.**
- How many questions? **From 1 to 5·10^4.**
- Is every `k` a real block? **Yes**: `1 ≤ k ≤ n`.
- Can the same block be asked twice? **Yes**. That is the reason for a table.

### Questions about the answers

- How big can an answer be? **Up to 10^10.** The biggest block is `100000 × 100000 = 10000000000`.
- Does that fit in a 32-bit `int`? **No**. An `int` stops at `2147483647`, and `46341 × 46341 = 2147488281` is already too big.

> **Note:** Do the "biggest answer" sum before you pick a type. `long long` in C++ and `long` in Java hold up to about `9 × 10^18`, so `10^10` is safe.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 5, k = 3      ->  9
```

**Why this example?** It is the simplest case. We can draw 3 rows of 3 students and count 9.

```text
n = 5, k = 1 and k = 5  ->  1 and 25
```

**Why this example?** These are the two ends of the table: box `0` and box `n - 1`. An off-by-one shows up first at the ends.

```text
n = 100000, k = 46341   ->  2147488281
```

**Why this example?** It is the first block whose size does not fit in an `int`. A program with `int` prints a negative number here.

We will use the first sample for our hand run: `n = 5` and the questions `3 1 5`.

Some observations:

- The size of block `k` is `k × k`. In box terms, box `i` holds `(i + 1) × (i + 1)`.
- The table is filled **once**, in `O(n)`. After that, every question is one box read.
- The type of the boxes matters as much as the formula.

### Brute force

The most direct idea: forget the table. For each question, count block `k` again by adding `k` rows of `k` students.

```python
total = 0
for row in range(k):
    total += k
```

This is correct, but a question about block `100000` costs `100000` additions, and there can be `5·10^4` questions. That is up to `5 × 10^9` steps, far too slow. Even `k * k` computed each time repeats work the table already holds.

### Optimal

We fill the table with the normal loop from the lesson, then read from it:

```python
def fill_squares(sq):
    n = len(sq)
    for i in range(n):
        side = i + 1
        sq[i] = side * side

def kth_square(sq, k):
    return sq[k - 1]
```

In C++ and Java, `side` is `long long` / `long`, so `side * side` is computed in 64 bits. Let's run it by hand on `n = 5`, starting from index 0:

- `i = 0`: `side = 1`, `sq[0] = 1`.
- `i = 1`: `side = 2`, `sq[1] = 4`.
- `i = 2`: `side = 3`, `sq[2] = 9`.
- `i = 3`: `side = 4`, `sq[3] = 16`.
- `i = 4`: `side = 5`, `sq[4] = 25`. Now `i = 5` is not `< 5`, so the loop stops.

Questions: `k = 3` reads `sq[2] = 9`; `k = 1` reads `sq[0] = 1`; `k = 5` reads `sq[4] = 25`. The output is `9`, `1`, `25`.

A wrong turn worth seeing: `return sq[k]` looks natural, because the question says "block `k`". For `k = 3` it returns `sq[3] = 16`, the size of block 4. For `k = 5` it reads box `5`, which does not exist. The other trap is the type: with `int side`, block `46341` gives `2147488281`, which wraps around to `-2147479015`. **Lesson: when the story counts from 1 and the array counts from 0, write the `- 1` in one place and test it on `k = 1` and `k = n`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the array of type `long long` / `long`, and is `side` 64-bit before we multiply? Yes.
- Does the fill loop run `i = 0` to `n - 1` with `i < n`? Yes.
- Does `kthSquare` read box `k - 1`? Yes.
- Do we fill the table once, before the questions? Yes, `main` calls `fillSquares` first.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the table filling up, then each question reading one box.

[[visual:squares-table-dry-run]]

### What is the time complexity?

Filling the table is `O(n)`. Each question is one box read, `O(1)`, so all questions are `O(q)`. The time complexity is `O(n + q)` overall.

### What is the space complexity?

`O(n)` for the table, with 8 bytes per box.

### Interesting observations

- A table turns repeated work into a lookup. We pay `O(n)` once, and every later question is free.
- The `- 1` lives in **one** place, `kthSquare`. The rest of the code never thinks about story numbers.
- Overflow is about the type of the **multiplication**, not only of the box. In C++, `int side` times `int side` overflows before the result reaches a `long long` box.

### Common mistakes

- Returning `sq[k]` instead of `sq[k - 1]`.
- Using an `int` array, or multiplying two `int`s, so blocks from `46341` on come out wrong.
- Filling with `i * i`, the box number squared, instead of `(i + 1) * (i + 1)`.

### Edge cases our tests check

`n = 1`, the first and the last block, the same block asked many times, blocks `46340` and `46341` on both sides of the `int` limit, block `65536` (whose square wraps to `0` in an `int`) and the biggest block `100000`.

### Interview follow-ups

- "Answer the total number of students in blocks 1 to `k`." Keep a second table of running totals.
- "Can you answer without any table?" Yes, `k * k` in 64 bits. The table idea pays off when each box is costly to compute.

**Reflection links a new idea to an old one: an array is a table we fill once with a loop and then read by index, as many times as we like.**
