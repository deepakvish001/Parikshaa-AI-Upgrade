## Problem

**You get a word `s` and `q` questions. Each question is a position `i`, counting from 1. Print the `i`-th character of `s`, or `OUT` if the word is shorter than `i`. Write the function `nthChar(s, i)`.**

```text
Input                    Output
gulmohar                 g
6                        r
1 8 4 9 1000000000 5     m
                         OUT
                         OUT
                         o
```

`gulmohar` has 8 letters. Position 1 is `g` and position 8 is the last letter, `r`. Positions 9 and 1000000000 do not exist, so `OUT`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. When a problem talks about "the 4th item", always ask: does counting start at 0 or at 1? The answer moves every index by one.

Let's break the statement into its **key parts**:

- We get **one word** `s` and **`q` questions**.
- A question is a **position `i` counting from 1**. The 1st character is at the front.
- If the position exists, print **that character**. If not, print **`OUT`**.
- Questions can be **huge**, up to `10^9`, far past the end of the word.

Before any logic, let's write the shape of the code we will fill in:

```cpp
string nthChar(const string& s, int i) {
    // return the i-th character (counting from 1) as a string,
    // or "OUT" if there is no such character
}
```

We don't know the body yet. But we know what goes in (the word and one position), what comes out (one character or `OUT`), and that we need the length `n` to know where the word ends.

### Questions about the word

- Can the word be empty? **No**. It has at least 1 letter.
- How long can it be? **Up to 10^5 letters.**
- Which characters? **English letters**, capital and small.

### Questions about the positions

- Can a position be 0 or negative? **No**. `i` is at least 1.
- Can it be bigger than the length? **Yes**, up to `10^9`.
- Does `10^9` fit in an `int`? **Yes**: `int` goes up to about `2.1 · 10^9`.
- Can the same position be asked twice? **Yes.**

> **Note:** A question bigger than the word is not an error in the input. It is a normal case with a normal answer, `OUT`. The code must handle it before it touches the string.

### Questions about the output

- One line per question, in order: one character, or the three letters `OUT`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
gulmohar, i = 4   ->  m
```

**Why this example?** A position in the middle. It forces us to turn "4th" into an index: `g u l m` is index `0 1 2 3`, so the 4th letter is at index `3`.

```text
gulmohar, i = 8   ->  r
```

**Why this example?** The **last** position. It is inside the word, and a range check written with `<` instead of `<=` wrongly calls it `OUT`.

```text
gulmohar, i = 9   ->  OUT
```

**Why this example?** Just one past the end. It is the smallest position that does not exist, so it tests the exact edge of the check.

We will hand run all three on `gulmohar`, `n = 8`.

Some observations:

- Position `i` (counting from 1) is **index `i − 1`** (counting from 0).
- The valid indices are `0` to `n − 1`, so the valid positions are `1` to `n`.
- A string lets us jump to any index at once. We never need to walk to it.

### Brute force

The most direct idea: for each question, walk the word from the front and count: 1, 2, 3, ... until the count equals `i`, or the word ends.

```python
def nth_char(s, i):
    pos = 0
    for ch in s:
        pos += 1
        if pos == i:
            return ch
    return "OUT"
```

This is correct, and the end of the loop gives `OUT` for free. But each question can walk the whole word: with `10^5` letters and `5 · 10^4` questions, that is up to `5 · 10^9` steps. Far too slow.

### Optimal

A string is a row of boxes, like an array, and `s[k]` jumps straight to box `k`. So we only need the right box and a check that it exists.

```python
def nth_char(s, i):
    n = len(s)
    if i < 1 or i > n:
        return "OUT"
    return s[i - 1]
```

Let's run it by hand on `gulmohar`, `n = 8`:

- `i = 4`: `4 > 8`? No. Return `s[3]`, which is `m`.
- `i = 8`: `8 > 8`? No. Return `s[7]`, which is `r`, the last letter.
- `i = 9`: `9 > 8`? Yes. Return `OUT`. We never read `s[8]`.

> **Note:** The order matters: **check first, read second**. In Java, `s.charAt(8)` on an 8-letter word throws an exception. In C++, `s[999999999]` reads memory that is not part of the string; the program may print junk or crash, and the bug can hide in small tests.

A wrong turn worth seeing: "a string index is `i`, so return `s[i]` when `i < n`". On `gulmohar` with `i = 4` this gives `s[4] = 'o'`, one letter too far, and `i = 8` becomes `OUT`. Every answer is shifted. **Lesson: when the statement counts from 1 and the language counts from 0, write the conversion `i − 1` once, in one place, and use it everywhere.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the check `i > n` (not `i >= n`), so that the last position works?
- Is the check done **before** `s[i − 1]` is read?
- Do we return a **string** (`"m"`), so that one function can return both a character and `OUT`?
- In C++, do we compare `i` with an `int` copy of `s.size()`, to avoid mixing signed and unsigned numbers?

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each position, the box it asks for, and the answer.

[[visual:nth-char-dry-run]]

### What is the time complexity?

Each question is one comparison and one jump to a box: `O(1)`. Reading the word is `O(n)`. The time complexity is `O(n + q)` overall.

### What is the space complexity?

`O(1)` extra beyond the word itself and the output.

### Interesting observations

- "1-based position `i`" and "0-based index `i − 1`" describe the same box. Mixing them up is the most common off-by-one bug there is.
- A range check is cheap, and it is the whole difference between `OUT` and a crash.
- The brute force walks; the optimal jumps. Strings and arrays both let you jump, and that is why they are fast.

### Common mistakes

- Returning `s[i]` instead of `s[i − 1]`.
- Writing the check as `i < n`, which loses the last character.
- No check at all, so a big `i` crashes (Java) or reads junk (C++).
- Walking the word for every question, which is too slow for many questions.

### Edge cases our tests check

A word of 1 letter, positions 1 and `n`, the position `n + 1` just past the end, `10^9`, the same position asked twice, words of capital and small letters, a word of `10^5` letters with `5 · 10^4` questions.

### Interview follow-ups

- "Answer questions that ask for the `i`-th character from the **end**." That is index `n − i`, with the same check `1 <= i <= n`.
- "Return the substring from position `l` to position `r`." Check `1 <= l <= r <= n`, then take `s.substr(l − 1, r − l + 1)` in C++ or `s.substring(l − 1, r)` in Java.

**Reflection links a new idea to an old one: a string is an array of characters, so "the i-th character" is just "box i − 1, if it exists", the same bounds check we wrote for arrays.**
