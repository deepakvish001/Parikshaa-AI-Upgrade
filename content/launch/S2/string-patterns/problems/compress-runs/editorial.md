## Problem

**For each word, replace every run of equal letters by the letter and the run's length, from left to right. Write `compress(s)`.**

```text
Input           Output
3               d4f2s1
ddddffs         w1
w               d12
dddddddddddd
```

`ddddffs` has the runs `dddd`, `ff` and `s`. A single `w` is a run of length 1, and it still gets its `1`. Twelve `d` give `d12`: the length is written with all its digits.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask what happens to a run of length 1 and to a run of 10 or more. Both answers change the code: one decides whether `1` is printed, the other decides how a number becomes text.

Let's break the statement into its **key parts**:

- We get `t` **words**, small letters only.
- A **run** is a group of the same letter **next to each other**. `hhhyhh` has three runs: `hhh`, `y`, `hh`.
- Each run becomes **the letter, then its length** written as a normal number.
- A run of length 1 is written as letter + `1`, so the output can be **longer** than the input.

Before any logic, let's write the shape of the code we will fill in:

```cpp
string compress(const string& s) {
    // for each run: find where it ends, add the letter and the length
}
```

We don't know the body yet. But we know the work is "find one run, write it, move to the next".

### Questions about the words

- Can a word be empty? **No**. At least 1 letter.
- Can one run be very long? **Yes**, up to 10^5 letters, so a length can have 6 digits.
- Can the same letter make two runs? **Yes**, if another letter sits between them.
- Only small letters? **Yes.**

> **Note:** The count is a number, not a character. In C++ turn it into text with `to_string(len)`; in Java, `StringBuilder.append(int)` does it for you; in Python, `str(len)`.

### Questions about the output

- One line per word. Even `abc` becomes `a1b1c1`, longer than `abc`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
aab          ->  a2b1
```

**Why this example?** The simplest case with two runs. The **last** run has length 1, which catches code that forgets the last run or drops the `1`.

```text
aaaaaaaaaa   ->  a10
```

**Why this example?** A run of exactly 10. Code that writes the length as one character, `'0' + 10`, prints `a:` instead.

```text
hhhyhh       ->  h3y1h2
```

**Why this example?** The letter `h` makes two runs. We must not add them up into `h5`: runs are about letters **next to each other**.

We will hand run `hhhyhh`.

Some observations:

- A run ends exactly where the letter **changes**, or where the word ends.
- Every letter belongs to **exactly one** run, so the runs cover the word with no gaps.
- If we know where a run starts, we can find where it ends by walking forward.

### Brute force

Walk with one index `k` and a counter. If `s[k]` equals `s[k - 1]`, count up. Otherwise, close the previous run and start a new count.

```python
r = []
count = 1
for k in range(1, len(s) + 1):
    if k < len(s) and s[k] == s[k - 1]:
        count += 1
    else:
        r.append(s[k - 1] + str(count))
        count = 1
```

This is correct, but look at the loop: it runs to `len(s)`, one step past the last letter, only so the **last run gets closed**. Most people write `range(1, len(s))` first, and then the last run is silently lost.

### Optimal

Use **two indices for one run**. `i` is where the run starts. Move `j` forward from `i` while `s[j]` equals `s[i]`. When `j` stops, the run is `s[i..j-1]`, its length is `j - i`, and the next run starts at `j`.

```python
def compress(s):
    n = len(s)
    r = ""
    i = 0
    while i < n:
        j = i
        while j < n and s[j] == s[i]:
            j += 1
        r += s[i] + str(j - i)
        i = j
    return r
```

Let's run it by hand on `hhhyhh` (`n = 6`), starting from index 0:

- `i = 0`: `j` moves over `h`, `h`, `h` and stops at 3, where `y` is. Length `3 - 0 = 3`. `r = h3`. `i = 3`.
- `i = 3`: `j` moves over `y` and stops at 4. Length 1. `r = h3y1`. `i = 4`.
- `i = 4`: `j` moves over `h`, `h` and stops at 6 because `j < n` is false. Length 2. `r = h3y1h2`. `i = 6`.
- `i = 6` is not less than `n`. Done: `h3y1h2`.

The last run needed no extra step. It ended because `j` reached `n`, and it was written like every other run.

> **Note:** There are two `while` loops, one inside the other, but this is **not** `O(n^2)`. `j` only moves forward, and `i` jumps straight to `j`. Each index is passed by `j` exactly once in total, so the work is `O(n)`. Say this out loud in an interview.

A wrong turn worth seeing: in C++, people often write `r += s[i]; r += '0' + len;`. It looks fine on `ddddffs` and prints `d4f2s1`. But for twelve `d`, `'0' + 12` is the character `<`, and the output is `d<`. **Lesson: a count is a number with as many digits as it needs. Test one run of at least 10 before you trust the code.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the inner loop check `j < n` **before** reading `s[j]`? Yes.
- Is the length `j - i`, not `j - i + 1`? Yes: `j` stops on the first different letter.
- Do we set `i = j` after each run? Yes, or the loop never ends.
- Do we write the length with `to_string` / `append(int)` / `str`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each run found, the answer growing, and each word printed.

[[visual:compress-dry-run]]

### What is the time complexity?

Each index is passed once by `j`, and each run adds a few characters, so the time complexity is `O(length)` per word and `O(total length)` overall.

### What is the space complexity?

`O(length)` for the answer, which can be up to twice the word (`abab...` gives `a1b1a1b1...`).

### Interesting observations

- "Two indices for one run" is a pattern of its own. It also finds the longest run, counts the runs, or removes repeated neighbours.
- The two-index version has no special case for the last run, which is exactly where the one-index version breaks.
- Compression is not always shorter. Here it is shorter only when the runs are long.

### Common mistakes

- Writing the length as one character, which breaks at 10.
- Forgetting the last run.
- Leaving out the `1` of a single letter.
- Reading `s[j]` before checking `j < n`.

### Edge cases our tests check

Runs of exactly 9 and 10, every run of length 1, a long run at the end, a last run of length 1, a run of 99, one run of 10^5 letters (`a100000`), words of 10^5 letters that alternate between two letters, and 10,000 one-letter words.

### Interview follow-ups

- "Print the compressed form only if it is shorter, else the word." Compare the two lengths at the end.
- "Expand `a3b2` back into `aaabb`." Read a letter, then read all the digits after it as one number.

**Reflection links a new idea to an old one: compression is the old "count a run" loop, with a second index that jumps the start to the end of each run.**
