## Problem

**For each word, print its middle: the one centre letter if the length is odd, or the two centre letters if the length is even. Write the function `middlePart(s)`.**

```text
Input          Output
3              n
mango          ai
rail           x
x
```

`mango` has 5 letters, so its middle is the letter at index 2. `rail` has 4 letters, so its middle is the pair at indexes 1 and 2. `x` is its own middle.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here one question, "odd or even?", splits the problem into two cases, and you want to see both cases before you write anything.

Let's break the statement into its **key parts**:

- We get `t` **words**, one per line.
- For each word we print **its middle**, which is a **string**, not always one character.
- **Odd length**: the middle is **1 letter**.
- **Even length**: the middle is **2 letters**, the two closest to the centre.

Before any logic, let's write the shape of the code we will fill in:

```cpp
string middlePart(const string& s) {
    int n = (int)s.size();
    // odd n: return 1 letter, even n: return 2 letters
}
```

We don't know the body yet. But we know what goes in (one word), what comes out (a string of 1 or 2 letters), and that the answer depends on `n % 2`.

### Questions about the words

- Can a word be empty? **No**. Every word has at least 1 letter.
- How long can a word be? **Up to 50 letters.**
- Which characters can appear? **Small letters only.**
- Can the length be 1 or 2? **Yes**. Then the whole word is the middle.

### Questions about the output

- One line per word, in the order of the input.
- The answer has **1 or 2 letters**, never more and never 0.

> **Note:** A good habit for any "middle" problem: write two small lengths, one odd and one even, and their middle indexes on paper. The table removes every doubt about `+ 1` or `- 1`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
mango  ->  n     (n = 5, middle index 2)
```

**Why this example?** A normal odd word. Indexes 0 and 1 are on the left, 3 and 4 on the right, and index 2 is alone in the centre.

```text
rail   ->  ai    (n = 4, middle indexes 1 and 2)
```

**Why this example?** A normal even word. There is no single centre box; the centre falls between index 1 and index 2, so both are the middle.

```text
x      ->  x     (n = 1, middle index 0)
```

**Why this example?** The smallest case. Any formula with `- 1` must still give index 0 here, not -1.

Let's make a small table, starting from the shortest word:

| n | n / 2 | middle indexes |
|---|---|---|
| 1 | 0 | 0 |
| 2 | 1 | 0, 1 |
| 3 | 1 | 1 |
| 4 | 2 | 1, 2 |
| 5 | 2 | 2 |

Some observations:

- For **odd** `n`, the middle index is exactly `n / 2` with whole-number division.
- For **even** `n`, the two middle indexes are `n / 2 - 1` and `n / 2`.
- In both cases `n / 2` is **in** the answer. Only the even case adds the box on its left.

### Brute force

The most direct idea: cut one letter from the front and one from the back, again and again, until 1 or 2 letters are left.

```python
while len(s) > 2:
    s = s[1:len(s) - 1]
```

This is correct, and it matches how we find a middle by hand. But every cut makes a new copy of the word, so a word of length `n` costs about `n^2 / 4` letter copies. It also hides the index rule that we will need again and again.

### Optimal

Use the table directly. Let `mid = n / 2`.

```python
def middle_part(s):
    n = len(s)
    mid = n // 2
    if n % 2 == 1:
        return s[mid:mid + 1]
    return s[mid - 1:mid + 1]
```

In C++ the same pieces are `s.substr(mid, 1)` and `s.substr(mid - 1, 2)`: the second number is how many letters. In Java they are `s.substring(mid, mid + 1)` and `s.substring(mid - 1, mid + 1)`: the second number is the end, not included.

A wrong turn worth seeing: a common first try counts the middle of `mango` as "the third letter" and writes index `n / 2 + 1`. That is `3`, which holds `g`. **Lesson: "the third letter" is index 2. Positions you count from 1, indexes start at 0.** Another slip, in Python, is `n / 2`: it gives the float `2.5`, and a string index must be a whole number, so Python stops with `TypeError`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the odd case return **1** letter and the even case **2**? Yes.
- For `n = 2`, is `mid - 1` equal to 0 and not -1? Yes, `2 / 2 - 1 = 0`.
- Is the division a whole-number division in every language? Yes: `/` on `int` in C++ and Java, `//` in Python, `Math.floor` in JavaScript.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the length, the case it picks, and the middle it returns.

[[visual:middle-word-dry-run]]

### What is the time complexity?

Each word needs one check and one substring of at most 2 letters, so the time complexity is `O(t)` for the logic. Reading the input is `O(total length)`.

### What is the space complexity?

`O(1)` extra: the answer has at most 2 letters.

### Interesting observations

- The **odd/even split** is a pattern you will see again: the middle of an array, the median of sorted numbers, and palindromes all use it.
- `n / 2` sits in the answer for both cases. Starting from it makes the code short.
- The table of small cases did all the thinking. Writing small cases is often faster than guessing a formula.

### Common mistakes

- Printing one letter for an even word.
- Using `n / 2 + 1`, counting from 1 instead of 0.
- In Python, writing `n / 2` instead of `n // 2`.
- In C++, passing an end index as the second number of `substr`.

### Edge cases our tests check

Words of length 1 and 2, the longest words of 49 and 50 letters, lengths 3 to 6 side by side, and words whose two middle letters are the same, like `abba`.

### Interview follow-ups

- "Return the middle of a number's digits." Turn the number into a string first, then use the same rule.
- "Return the middle `k` letters." Start at `(n - k) / 2`, and ask what to do when `n` and `k` have different parity.

**Reflection links a new idea to an old one: the middle of a word is found with the same index rules as an array, and a small table of cases is the safest way to get them right.**
