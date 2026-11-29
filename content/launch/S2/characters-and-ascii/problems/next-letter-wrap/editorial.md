## Problem

**Replace every letter of a lowercase word by the next letter of the alphabet, where the letter after `z` is `a`. Use a function `nextLetter` inside a function `shiftWord`.**

```text
Input      Output
bazaar     cbabbs
```

`b` becomes `c`, each `a` becomes `b`, `r` becomes `s`, and the `z` in the middle wraps round to `a`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "What comes after `z`?" is the question that decides this problem.

Let's break the statement into its **key parts**:

- We get **one word** of lowercase letters.
- Every letter moves **one place forward** in the alphabet.
- The alphabet **wraps round**: after `z` comes `a`. This is the only tricky letter.
- We print **letters**, not codes. The answer is a word of the same length.

Before any logic, let's write the shape of the code we will fill in:

```cpp
char nextLetter(char c) {
    // return the letter after c, and 'a' after 'z'
}

string shiftWord(const string& s) {
    // build a new word, letter by letter, with nextLetter
}
```

We don't know the bodies yet. But we know that `nextLetter` works on one letter and `shiftWord` only calls it for each letter.

### Questions about the word

- Can the word be empty? **No**. It has at least 1 letter.
- How long can it be? **Up to 10^5 letters.** One pass is enough, but we must not do anything slow per letter.
- Can it have capitals, digits or spaces? **No**. Only `a` to `z`.
- Can a letter repeat? **Yes**. Every copy moves the same way.

> **Note:** "Only lowercase" is a real promise here. It means `c - 'a'` is always between 0 and 25, so we do not need a group check.

### Questions about the output

- One line, the same length as the input.
- Every character is again a lowercase letter. A `{` in the output means the wrap is missing.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
mnop   ->  nopq
```

**Why this example?** It is the simplest case: no `z`, so "add 1 to the code" works for every letter.

```text
zzzz   ->  aaaa
```

**Why this example?** Every letter wraps. If the wrap is missing, the whole output is `{{{{`.

```text
bazaar ->  cbabbs
```

**Why this example?** It mixes normal letters with one `z` in the middle, so the wrap must happen at the right place and only there. We will use it for our hand run.

Some observations:

- In the ASCII table, `'a'..'z'` are codes 97 to 122, **in order with no gaps**. So `c + 1` is the next letter for `a` to `y`.
- `'z' + 1` is 123, which is `{`. That is why `z` needs care.
- Each letter is handled **on its own**. The neighbours do not matter.

### Brute force

The most direct idea: write the alphabet out, with an extra `a` at the end, and look each letter up.

```python
ALPHABET = "abcdefghijklmnopqrstuvwxyza"

def next_letter(c):
    return ALPHABET[ALPHABET.index(c) + 1]
```

For `z`, `index` finds place 25, and place 26 holds the extra `a`. This is correct. But `index` can scan up to 26 places for every letter, and the extra `a` is a trick that hides the real idea.

### Optimal

Let's turn the letter into a **position** from 0 to 25, move it, and turn it back:

- position: `c - 'a'` (0 for `a`, 25 for `z`);
- one step forward: `position + 1` (now 1 to 26);
- wrap: `% 26`, which turns 26 into 0 and leaves 1 to 25 alone;
- back to a letter: `'a' + new position`.

```python
def next_letter(c):
    pos = ord(c) - ord("a")
    return chr(ord("a") + (pos + 1) % 26)
```

In C++ and Java the same line is `(char)('a' + (c - 'a' + 1) % 26)`. The cast matters: in Java `'a' + ...` is an `int`, and an `int` prints as digits.

Let's run it by hand on `bazaar`, starting from index 0:

- `b`: position 1, 1 + 1 = 2, 2 % 26 = 2, so `c`.
- `a`: position 0, 0 + 1 = 1, so `b`.
- `z`: position 25, 25 + 1 = 26, 26 % 26 = 0, so `a`. This is the wrap.
- `a`: `b`. `a`: `b`.
- `r`: position 17, 18, so `s`.

The new word is `cbabbs`.

> **Note:** The pattern "position, change, `% 26`, back to a letter" is worth learning by heart. The same four steps shift by 3, by 13 or by any number.

A wrong turn worth seeing: a common first try in Java is `res.append('a' + (c - 'a' + 1) % 26)`. The formula is right, but `StringBuilder.append(int)` adds the number, so `bazaar` prints `9998979898115`. **Lesson: arithmetic on a `char` gives an `int`. Cast back with `(char)` before you store or print it.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `nextLetter` subtract `'a'` before `% 26`? Yes. Taking `% 26` of the code itself gives wrong letters.
- Does it cast the result to `char`? Yes.
- Does `shiftWord` call `nextLetter` for **every** letter, including the last one? Yes.
- In C++, do we build the answer with `+=` on a `string` (fast), not by copying the whole word each time? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each letter, the letter it becomes, and the new word growing.

[[visual:next-letter-dry-run]]

### What is the time complexity?

Each letter needs one subtraction, one addition, one `%` and one cast, so `O(1)` per letter and the time complexity is `O(n)` for a word of `n` letters.

### What is the space complexity?

`O(n)` for the new word. Everything else is `O(1)`.

### Interesting observations

- `% 26` makes the alphabet a **circle**. The same trick makes clock hours wrap after 12.
- The wrap only works on the **position**, not on the code. `(c + 1) % 26` mixes the two and gives nonsense.
- `nextLetter` knows nothing about words. `shiftWord` knows nothing about letters. Each function does one job.

### Common mistakes

- Forgetting the wrap, so `z` becomes `{`.
- Forgetting the `(char)` cast in Java, so numbers are printed.
- Taking `% 26` of the code instead of the position.
- Writing a long chain of `if (c == 'a') ... else if (c == 'b') ...`. It is 26 branches where one line is enough.

### Edge cases our tests check

A single `z`, a single `a`, words of only `z`, `z` at the front and at the end, the whole alphabet, repeated letters, and words of 100,000 letters, some with `z` as the last letter.

### Interview follow-ups

- "Shift by `k` places, where `k` can be large." Use `(c - 'a' + k) % 26`, and take `k % 26` first.
- "Go one letter back instead." Use `(c - 'a' + 25) % 26`, so `a` goes to `z` without a negative number.

**Reflection links a new idea to an old one: `% 26` on a letter's position is the same wrap-round as `% n` on an array index.**
