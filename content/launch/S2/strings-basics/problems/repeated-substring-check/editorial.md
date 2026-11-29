## Problem

**For each word `s` of length `n`, print the smallest block length `p` such that `p` divides `n` and `s` is its first `p` characters written again and again (`s[i] == s[i % p]` for every `i`). Write the function `smallestBlock(s)`.**

```text
Input     Output
3         2
abab      3
abc       1
zzz
```

`abab` is the block `ab` written 2 times. `abc` has no shorter block, so the whole word is the block, and the answer is `3`. `zzz` is the block `z` written 3 times.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Smallest", "largest" and "any" are three different problems. Here the word **smallest** decides the order in which we search.

Let's break the statement into its **key parts**:

- We get `t` **words**, one per line, made of small letters.
- A **block** is the start of the word, its first `p` characters.
- The block must **fit a whole number of times**: `p` must divide `n`. A block of length 2 can never make a word of length 5.
- Written again and again, the block must give **exactly** the word.
- We want the **smallest** `p` that works. One always exists, because `p = n` works for every word.

Before any logic, let's write the shape of the code we will fill in:

```cpp
bool repeatsWith(const string& s, int p) {
    // is s its first p characters written again and again?
}

int smallestBlock(const string& s) {
    // try block lengths in a good order and return the smallest that works
}
```

We don't know the bodies yet. But we know what goes in (one word), what comes out (one number from `1` to `n`), and that the problem splits into two smaller ones: **check one `p`**, and **choose which `p` to check**.

### Questions about the words

- Can a word be empty? **No**. Every word has at least 1 letter.
- How long can a word be? **Up to 2000 letters.**
- Which characters? **Small letters only.**
- How much input in total? **The sum of `n^2` over all words is at most `10^7`.** This tells us that work of about `n^2` steps per word is fine.

> **Note:** A limit like "the sum of `n^2` is at most `10^7`" is a hint from the problem setter. It says: an `O(n^2)` solution per word will pass. So we don't need anything clever. We need something correct and clean.

### Questions about the answer

- Can more than one `p` work? **Yes.** For `abababab`, the lengths `2`, `4` and `8` all work. We print `2`.
- Is there always an answer? **Yes**: `p = n`.
- Is the answer always a divisor of `n`? **Yes**, by the rules.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
abab          ->  2
```

**Why this example?** The simplest real repeat: a block of 2 written 2 times. It shows that `p = 1` must fail first.

```text
abcabcabcabc  ->  3
```

**Why this example?** Here `3`, `6` and `12` all work. It tests that we print the **smallest**, not just any that works.

```text
aba           ->  3
```

**Why this example?** It looks like `ab` repeated, but `ab` written again and again gives `ab`, `abab`, `ababab`, never `aba`. Its length `3` is not a multiple of `2`. It tests the "must divide `n`" rule.

```text
zzz           ->  1
```

**Why this example?** One letter repeated. The smallest possible answer, found at the very first try.

We will hand run `abab` and `aba`. One has a real block; the other has a block that only looks real.

Some observations:

1. **The answer must divide `n`.** So we only need to look at the divisors of `n`. A word of length `12` has only 6 of them: `1, 2, 3, 4, 6, 12`.
2. **If we try `p` from small to large, the first one that works is the smallest.** We can stop there.
3. **`p = n` always works**, so the search always ends with an answer.
4. **How to check one `p`?** If `s` is the block written again and again, then box `i` of `s` belongs to copy number `i / p` of the block, at place `i % p` inside it. So box `i` must hold the same letter as box `i % p`. That is the condition **`s[i] == s[i % p]` for every `i`**.

Let's see observation 4 on `abab` with `p = 2`. Box `2` is `a`, and `2 % 2 = 0`, so it must equal box `0`, which is `a`. Box `3` is `b`, and `3 % 2 = 1`, so it must equal box `1`, which is `b`. Every box matches, so `p = 2` works.

A picture helps. Write the word in rows of `p` letters, one row under the other. For `abcabcabcabc` and `p = 3`:

```text
a b c
a b c
a b c
a b c
```

The word repeats with block length `p` exactly when every **column** holds one letter only, and the last row is **full**. A column is the set of boxes with the same `i % p`, and that is where the check comes from. With `p = 2`, the rows of `aba` are `ab` and `a`: the columns match, but the last row is not full, and that is the `n % p` rule.

### Brute force

The most direct idea: for each `p` that divides `n`, actually **build** the block written `n / p` times, and compare that new string with `s`.

```python
def smallest_block(s):
    n = len(s)
    for p in range(1, n + 1):
        if n % p == 0:
            built = s[:p] * (n // p)
            if built == s:
                return p
    return n
```

Let's run it from `p = 1` on `abab`, `n = 4`:

- `p = 1`: `4 % 1 = 0`. The block is `a`, built 4 times: `aaaa`. Not equal to `abab`.
- `p = 2`: `4 % 2 = 0`. The block is `ab`, built 2 times: `abab`. Equal. Return `2`.

This is correct. How much work is it? For each divisor it builds a string of `n` letters and compares `n` letters. With `d(n)` divisors, that is about `n · d(n)` steps, and it also makes a new string of `n` letters every time.

> **Note:** Here are the complexity boxes for this problem. Trying **every** `p` from `1` to `n` and checking each in `O(n)` is `O(n^2)`, which the limit already allows. Trying **only divisors** is `O(n · d(n))`, and `d(n)` is small (at most 40 for `n ≤ 2000`). Faster ideas exist (an `O(n)` one comes in a later chapter), but we don't need them here.

### Optimal

The brute force is already fast enough; let's make it **cleaner**. Instead of building a copy, we check observation 4 directly, box by box, and stop at the **first** mismatch.

First, the check for one `p`:

```python
def repeats_with(s, p):
    for i in range(len(s)):
        if s[i] != s[i % p]:
            return False
    return True
```

For `i < p`, `i % p` is `i` itself, so those boxes always match; the real checks start at `i = p`. We loop from `0` anyway, because it is simpler and costs almost nothing.

Then the search, from small to large, over divisors only:

```python
def smallest_block(s):
    n = len(s)
    for p in range(1, n + 1):
        if n % p == 0:
            if repeats_with(s, p):
                return p
    return n
```

The last `return n` is never reached, because `p = n` always passes: `i % n` is `i` for every `i < n`. It is there so every path of the function returns a value.

Let's run it by hand on `abab`, `n = 4`, starting from `p = 1`:

- `p = 1`: `4 % 1 = 0`, so check. `i = 0`: `s[0] = a`, `s[0 % 1] = s[0] = a`, match. `i = 1`: `s[1] = b`, `s[1 % 1] = s[0] = a`. Mismatch, return false. Only two letters were read.
- `p = 2`: `4 % 2 = 0`, so check. `i = 0, 1`: match themselves. `i = 2`: `s[2] = a`, `s[0] = a`, match. `i = 3`: `s[3] = b`, `s[1] = b`, match. Return true.
- `smallestBlock` returns `2`.

Now `aba`, `n = 3`:

- `p = 1`: `i = 1`: `s[1] = b`, `s[0] = a`. Mismatch.
- `p = 2`: `3 % 2 = 1`, not `0`. **Skip.** We never check it.
- `p = 3`: `3 % 3 = 0`. Every `i < 3` matches itself. Return `3`.

Let's also run the second sample word `abcabcabcabc`, `n = 12`, because more than one block works there:

- `p = 1`: `i = 1`: `s[1] = b`, `s[0] = a`. Mismatch after two letters.
- `p = 2`: `12 % 2 = 0`. `i = 2`: `s[2] = c`, `s[0] = a`. Mismatch after three letters.
- `p = 3`: `12 % 3 = 0`. Boxes `3` to `11` are compared with boxes `0, 1, 2, 0, 1, 2, ...`, and all match. Return `3`.

The lengths `6` and `12` would also pass, but we never try them. Going up from `1` and stopping at the first success is exactly what makes the answer the smallest.

Why does `p = n` always work? With `p = n`, every index `i` from `0` to `n − 1` is smaller than `p`, so `i % p = i`, and the check compares each box with itself. So the loop always ends with an answer, at the latest at `p = n`, and `smallestBlock` never needs a special "no answer" case.

Why do multiples of a working `p` also work? If `abc` written 4 times gives the word, then `abcabc` written 2 times gives the same word, because `abcabc` is itself `abc` written twice. In terms of the check: if `s[i] == s[i % 3]` for every `i`, then the box `i % 6` also holds `s[(i % 6) % 3] = s[i % 3]`, so `s[i] == s[i % 6]` too. This is why the problem asks for the smallest: the larger answers carry no new information.

A wrong turn worth seeing: what if we drop the `n % p == 0` test and check every `p`? On `aba`, `p = 2` gives: `i = 2`, `s[2] = a`, `s[2 % 2] = s[0] = a`. Match! The check passes, and we would print `2`. **But this is the wrong answer!** The condition `s[i] == s[i % p]` only says "the word **starts like** the block repeated". It does not say the last copy is complete. **Lesson: when a check has two parts, both must hold. Here "fits a whole number of times" is the part that is easy to forget.**

A second wrong turn: "let's try `p` from `n − 1` down to `1`, and print the first that works". On `aaaa` that finds `p = 2` before `p = 1`. Going from large to small finds the **largest** block. **Lesson: when you stop at the first success, the order of the search decides which answer you get.**

Let's recap the plan in pseudocode:

```text
for p = 1, 2, ..., n:
    if n % p != 0: skip
    if s[i] == s[i % p] for every i from 0 to n - 1:
        return p
return n   (never reached: p = n always works)
```

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Does the search go from `p = 1` **up**, so the first success is the smallest?
- Is there an `n % p == 0` test before the check?
- Does `repeatsWith` return false at the **first** mismatch, and true only after the loop?
- Is `i % p` safe? Yes: `p` starts at `1`, so we never take `% 0`.
- Does `smallestBlock` return a value on every path, including after the loop?

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each block length that is tried, whether it works, and the answer.

[[visual:repeated-block-dry-run]]

### What is the time complexity?

For one word we try every `p` from `1` to `n`, and the `n % p` test is `O(1)`, so that loop is `O(n)`. For each of the `d(n)` divisors, `repeatsWith` reads at most `n` letters. So one word costs `O(n + n · d(n)) = O(n · d(n))`, which is at most `O(n^2)`. With the sum of `n^2` at most `10^7`, the time complexity over all words is well inside the limit. In practice most wrong `p` stop after a few letters.

### How many divisors can a length have?

The cost per word depends on `d(n)`, the number of divisors of `n`. For a prime length like `1999`, `d(n) = 2`: only `1` and `n` are tried. For a length like `1680 = 2^4 · 3 · 5 · 7`, `d(n) = 40`, which is the most any length up to `2000` has. Even then, `40 · 1680` is about `67,000` letter comparisons for one word, and only three such words fit in the limit on the sum of `n^2`. So the tests with length `1680` are the hardest ones for this solution, and they are still small.

### What is the space complexity?

`O(1)` extra: a few indices. The brute force needs `O(n)` for the string it builds.

### Interesting observations

- **`i % p` maps any position into the first block.** The same trick turns a long walk around a circle, or a repeating timetable, into an index inside one period.
- **The answer is a divisor of `n`, and the search can be cut to divisors.** Looking at the answer's shape before searching saved most of the work.
- **The order of the search is part of the answer.** From small to large gives the smallest; from large to small gives the largest.
- If `p` works, every multiple of `p` that divides `n` also works. That is why `abcabcabcabc` passes with `3`, `6` and `12`.

### Common mistakes

- Checking only `p = 1` and `p = n`.
- Trying a `p` that does not divide `n`, so `aba` is taken as `ab` repeated.
- Searching from large to small and printing the largest block.
- Comparing `s[i]` with `s[i − p]` but starting at `i = 0`, which reads before the start of the word. (Start at `i = p` if you write it that way.)
- Building a new string for every `p` inside a loop over all `p`, not just divisors: still correct here, but slow when the limits grow.

### Edge cases our tests check

Words of one letter, one letter repeated, one different letter in a long run of `a`, words where several block lengths work, words where a non-divisor would wrongly pass, prime lengths, lengths with many divisors (`1680`), nested blocks like `abab` written again and again, the longest words of `2000` letters, and 10,000 short words in one test.

### Interview follow-ups

- "How many different block lengths work?" Count the divisors `p` that pass instead of stopping at the first.
- "Can you do it in `O(n)`?" Yes, with a prefix function or the "find `s` inside `s + s`" idea, which later chapters teach.
- "Is the word a rotation of another word of the same length?" Another job where `i % n` (or `s + s`) helps.

### Related problems

`reverse-a-word` (walking indices of a word), `starts-and-ends-with` (comparing a piece with the start of a word), and `count-a-char` (one pass over a word).

**Reflection links a new idea to an old one: `s[i] == s[i % p]` is the "wrap around with `%`" trick from the arrays module, and trying every divisor is the same "try every candidate in order and stop at the first that works" search we used for small numbers.**
