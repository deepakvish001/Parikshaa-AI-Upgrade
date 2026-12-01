## Problem

**A board of `n` rows and `m` columns has one lowercase letter in every cell. Print the letter that appears the most times in the whole grid and its count. On a tie, print the letter that comes first in the alphabet.**

```text
Input          Output
2 3            d 3
dad
bad
```

Row 0 has `d`, `a`, `d`. Row 1 has `b`, `a`, `d`. So `d` appears 3 times, `a` 2 times and `b` once. The answer is `d 3`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For a "most common" question, two questions always matter: what happens on a tie, and does the count cover everything or only a part?

Let's break the statement into its **key parts**:

- The input is a **grid of characters**. Each row is one string, so `g[r][c]` is a single letter.
- We count over the **whole grid**, every row and every column. Not only the first row.
- We print **two things**: the letter and its count, with one space between them.
- On a tie we print the **earlier letter** in the alphabet. This is important: the tie rule decides one comparison sign in our code.

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<int> letterCounts(const vector<string>& g) {
    // box k = how many times letter number k appears
}

int bestLetter(const vector<int>& counts) {
    // the letter number with the biggest count, earlier on a tie
}
```

We don't know the bodies yet. But we know what goes in, what comes out, and that the job splits into two small parts: first count, then choose.

### Questions about the grid

- Can the grid be empty? **No**. At least 1 row and 1 column.
- How big can it be? **Up to 500 × 500**, so 250000 cells.
- Which characters? **Only `a` to `z`**, lowercase.
- Can one letter fill the whole grid? **Yes**. Then its count is `n · m`.

### Questions about the output

- Is there always an answer? **Yes**. Some letter appears at least once.
- Can the count be large? **Up to 250000**. It fits in an `int` easily.
- Format: the letter, a space, the number. For example `k 3`.

> **Note:** "Earlier letter on a tie" looks like a small detail. It is the line where most wrong answers come from, so we will keep it in mind when we choose `>` or `>=`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
dad
bad            ->  d 3
```

**Why this example?** It is small, the answer is clear, and the top letter `d` is spread over both rows. Code that reads only row 0 would say `d 2`.

```text
kite
tick
kept           ->  k 3
```

**Why this example?** `k` and `t` both appear 3 times. It checks the tie rule: `k` comes before `t`, so `k` wins.

```text
zz
aa
aa             ->  a 4
```

**Why this example?** Row 0 is all `z`, but the whole grid has more `a`. It catches the mistake of counting only the first row.

We will use the first example for the hand run. It has two rows and three different letters, which is enough to see the counters grow.

Some observations:

- We must look at **every cell**. The answer letter can be anywhere.
- There are only **26 possible letters**. So we can keep one counter per letter.
- A letter can be turned into a box number: `ch - 'a'` gives 0 for `a`, 1 for `b`, and 25 for `z`.

### Brute force

The most direct idea: try each letter from `a` to `z`. For each one, walk the whole grid and count it. Keep the letter with the biggest count.

```python
best_letter, best_count = "a", -1
for k in range(26):
    letter = chr(ord("a") + k)
    total = 0
    for row in g:
        for ch in row:
            if ch == letter:
                total += 1
    if total > best_count:
        best_letter, best_count = letter, total
```

This is correct. Letters are tried in alphabet order, and a later letter replaces the best only when it is strictly bigger, so ties keep the earlier letter. But it walks the grid 26 times: for 250000 cells that is 6500000 steps. It works, but we are reading every cell 26 times to learn one thing about it.

### Optimal

Each cell is one letter, and that letter only needs to add 1 to its own counter. So we walk the grid **once** and keep **26 counters** in an array:

```python
def letter_counts(g):
    counts = [0] * 26
    for r in range(len(g)):
        for c in range(len(g[r])):
            ch = g[r][c]
            k = ord(ch) - ord("a")
            counts[k] += 1
    return counts
```

Then we choose. Start with `best = 0`, the letter `a`. Walk the boxes from 1 to 25, and move `best` only when a box is **strictly bigger**:

```python
def best_letter(counts):
    best = 0
    for k in range(1, 26):
        if counts[k] > counts[best]:
            best = k
    return best
```

Let's run it by hand on `dad` and `bad`, starting from row 0, column 0:

- `r = 0, c = 0`: `d`, box 3. `counts[3] = 1`.
- `r = 0, c = 1`: `a`, box 0. `counts[0] = 1`.
- `r = 0, c = 2`: `d`, box 3. `counts[3] = 2`.
- `r = 1, c = 0`: `b`, box 1. `counts[1] = 1`.
- `r = 1, c = 1`: `a`, box 0. `counts[0] = 2`.
- `r = 1, c = 2`: `d`, box 3. `counts[3] = 3`.

Now choose. `best = 0` with count 2. Box 1 has 1: not bigger. Box 2 has 0. Box 3 has 3: bigger, so `best = 3`. No box after it is bigger than 3. Letter number 3 is `d`, so we print `d 3`.

A wrong turn worth seeing: it feels natural to write `counts[k] >= counts[best]`, since "equal is also the biggest". On `kite`, `tick`, `kept`, the box for `k` (number 10) gets 3 and `best` becomes 10. Later the box for `t` (number 19) also has 3, and `>=` moves `best` to 19. We print `t 3`, which is wrong. **Lesson: when you walk in order and want the first winner, move only on strictly bigger.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `counts` start with 26 zeros? Yes.
- Do both loops cover the whole grid: `r` from 0 to `n - 1` and `c` from 0 to `m - 1`? Yes.
- Is the box number `ch - 'a'`, between 0 and 25? Yes, because every cell is `a` to `z`.
- Is the comparison in `bestLetter` strict? Yes, so ties keep the earlier letter.
- Do we print the letter as a character, not as its number? Yes: `'a' + best`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each cell adds 1 to its box, and then `best` moves to the biggest box.

[[visual:letter-count-dry-run]]

### What is the time complexity?

One walk over all `n · m` cells, then 26 steps to choose. So the time complexity is `O(n · m)`. The brute force is `O(26 · n · m)`: the same order, but 26 times the work.

### What is the space complexity?

`O(26)` extra for the counters, which is `O(1)`: it does not grow with the grid. The grid itself takes `O(n · m)`.

### Interesting observations

- A character can be used as an array index after `ch - 'a'`. This "letter to box number" trick appears in many string and grid problems.
- Splitting the job into "count" and "choose" made each part tiny and easy to check.
- The tie rule became one character in the code: `>` instead of `>=`.

### Common mistakes

- Counting only row 0, or only the first column.
- Using `>=` in the choose step, so the later letter wins a tie.
- Printing the letter number (like `3`) instead of the letter (`d`).
- Starting `best` at a box that may have count 0 and never comparing box 0. Starting at `best = 0` and walking from box 1 avoids this.

### Edge cases our tests check

A single cell, every cell the same letter, all 26 letters once each, a five-way tie, ties between `y` and `z`, a first row that points to the wrong letter, a single row, a single column, and a full 500 × 500 grid.

### Interview follow-ups

- "Print every letter with its count, in alphabet order." Walk the 26 boxes and print the ones above 0.
- "Find the most common letter in each row." Reset the counters at the start of every row.
- "What if the grid can hold any character, not only `a` to `z`?" Use 256 boxes, one per byte value.

**Reflection links a new idea to an old one: picking the most common letter is the running maximum from earlier chapters, done over 26 counters that one walk of the grid has filled.**
