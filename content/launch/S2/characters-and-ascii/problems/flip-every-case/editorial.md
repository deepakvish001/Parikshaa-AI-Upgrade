## Problem

**A line of text was typed with Caps Lock on. Flip the case of every letter, and leave every other character, spaces included, as it is. Use a function `flipLetter` inside a function `flipLine`.**

```text
Input        Output
tEA AT 4!    Tea at 4!
```

`t` becomes `T`, and `E`, `A`, `A`, `T` become small. The two spaces, the `4` and the `!` do not change.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Can the input have spaces?" changes even the way you read it.

Let's break the statement into its **key parts**:

- We get **one line**, and it **can have spaces**. This is important: reading "one word" loses the rest of the line.
- Only **letters** change. A small letter becomes a capital, a capital becomes small.
- **Everything else stays**: digits, punctuation, and every space, even two in a row.
- We print a line of **the same length**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
char flipLetter(char c) {
    // flip the case of a letter, return anything else unchanged
}

string flipLine(const string& s) {
    // build a new line with flipLetter on every character
}
```

We don't know the bodies yet. But we know `flipLetter` decides for one character and `flipLine` only walks the line.

### Questions about the line

- Can it be empty? **No**. It has at least 1 character.
- Can it have spaces? **Yes**, and several in a row. Not at the very start or end.
- Can it have digits and punctuation? **Yes**: any code from 32 to 126.
- How long? **Up to 10^5 characters.**

> **Note:** Spaces change the reading. `cin >> s` and `in.next()` stop at the first space. Use `getline(cin, s)` in C++ and `readLine()` in Java.

### Questions about the output

- One line, every character in its place.
- A line with no letters comes out exactly as it went in.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
ABC xyz   ->  abc XYZ
```

**Why this example?** It is the simplest case: one word of capitals and one of small letters, with one space that must survive.

```text
2026 10 19   ->  2026 10 19
```

**Why this example?** There are no letters at all, so nothing may change. Any formula used on every character breaks here.

```text
tEA AT 4!   ->  Tea at 4!
```

**Why this example?** It has both cases, two spaces, a digit and punctuation, and it is short enough to run in our head. We will use it for our hand run.

Some observations:

- A capital and its small letter are always **32 apart**: `'a' - 'A' = 32`.
- So the same letter sits at the **same position** in both groups: `c - 'a'` for small, `c - 'A'` for capitals.
- Each character is decided **on its own**.

### Brute force

The most direct idea: write both alphabets out, find the character in one of them, and take the letter at the same place in the other.

```python
SMALL = "abcdefghijklmnopqrstuvwxyz"
CAPS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"

def flip_letter(c):
    if c in SMALL:
        return CAPS[SMALL.index(c)]
    if c in CAPS:
        return SMALL[CAPS.index(c)]
    return c
```

This is correct, and it already has the right shape: check the group, then change. But each character can scan 52 letters, and the place it finds is just the position that `c - 'a'` gives directly.

### Optimal

Let's move a letter to the other group with its position:

- small to capital: `c - 'a' + 'A'`;
- capital to small: `c - 'A' + 'a'`;
- anything else: return `c`.

```python
def flip_letter(c):
    if "a" <= c <= "z":
        return chr(ord(c) - ord("a") + ord("A"))
    if "A" <= c <= "Z":
        return chr(ord(c) - ord("A") + ord("a"))
    return c
```

In C++ and Java, cast the result with `(char)`. Each `if` returns at once, so a letter is changed only once.

Let's run it by hand on `tEA AT 4!`, starting from index 0:

- `t`: small, 116 - 97 + 65 = 84, which is `T`.
- `E`: capital, 69 - 65 + 97 = 101, which is `e`. `A` becomes `a`.
- space: in neither group, stays.
- `A` becomes `a`, `T` becomes `t`.
- space stays, `4` stays, `!` stays.

The new line is `Tea at 4!`.

> **Note:** "Check the group, then change" is the rule of this whole chapter. A formula is only safe on the characters it was made for.

A wrong turn worth seeing: a common first try writes two separate checks, `if (small) c = capital; if (capital) c = small;`, each changing `c`. For `t`, the first `if` makes it `T`, and the second `if` sees a capital and makes it `t` again. Every letter ends up small. **Lesson: when a value can match two checks one after another, use `else if`, or return at once.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we read the **whole line**? Yes: `getline` in C++, `readLine` in Java, `readline` in Python.
- Does `flipLetter` return `c` unchanged for non-letters? Yes, the last `return c`.
- Is each letter changed **once**? Yes, every branch returns.
- Do we keep every space, even repeated ones? Yes: `flipLine` copies each character to the new line.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each character, what it becomes, and the new line growing.

[[visual:flip-case-dry-run]]

### What is the time complexity?

Each character needs at most four comparisons and one addition, so `O(1)` per character and the time complexity is `O(n)` for a line of `n` characters.

### What is the space complexity?

`O(n)` for the new line. Everything else is `O(1)`.

### Interesting observations

- Since the gap is 32, `c ^ 32` also flips a letter's case. It is a neat trick, but only **after** the group check: on a space it gives code 0.
- `flipLetter` doesn't know about lines, and `flipLine` doesn't know about case. Splitting the job keeps each part small.
- The library has `toupper` and `tolower` (C++) and `Character.toUpperCase` (Java). In C++ they return an `int`, so cast before you print.

### Common mistakes

- Using `c ^ 32` or `c - 32` on every character.
- Reading one word with `cin >> s` or `in.next()`, so the rest of the line is lost.
- Two separate `if`s that change `c`, so small letters flip twice.
- Printing `toupper(c)` in C++ without a cast, which prints a number.

### Edge cases our tests check

One small letter, one non-letter, three spaces in a row, a line of only digits and spaces, single capitals between spaces, punctuation inside words, the neighbours of both letter groups (`@`, `[`, `` ` ``, `{`), and lines of 100,000 characters.

### Interview follow-ups

- "Make only the first letter of each word a capital." Keep a flag "the last character was a space" and change only after it.
- "Do it in place, without a new string." In C++, change `s[i]` directly; a Java `String` cannot change, so use a `char[]`.

**Reflection links a new idea to an old one: "check the group, then change" is the same guard as checking an index before reading an array.**
