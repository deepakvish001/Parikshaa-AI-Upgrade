## Problem

**For each pair of words, print `SAME` if they are exactly the same text and `DIFFERENT` otherwise. Write the function `sameWord(a, b)`.**

```text
Input              Output
3                  SAME
meera meera        DIFFERENT
meera Meera        DIFFERENT
rohan rohit
```

Line 1 is the same text. Line 2 differs only in a capital `M`, and that is enough. Line 3 has two names of the same length that still differ.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Does case matter?" is the first question for any string comparison, and the answer changes the code.

Let's break the statement into its **key parts**:

- We get `t` **lines**, and each line has **two words**.
- We answer one yes/no question per line: **are they the same text?**
- "Same text" means **same length** and **the same character at every index**.
- **Case matters**: `m` and `M` are different characters (codes 109 and 77).

Before any logic, let's write the shape of the code we will fill in:

```cpp
bool sameWord(const string& a, const string& b) {
    // true if a and b hold exactly the same text
}
```

We don't know the body yet. But we know what goes in (two words), what comes out (true or false), and that the harness turns it into `SAME` or `DIFFERENT`.

### Questions about the words

- Can a word be empty? **No**. Each word has at least 1 letter.
- How long can a word be? **Up to 30 letters.**
- Can the two words have different lengths? **Yes**. Then they are surely `DIFFERENT`.
- Does case matter? **Yes.**

### Questions about the output

- One line per pair, `SAME` or `DIFFERENT`, in capital letters, in the order of the input.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
meera meera  ->  SAME
```

**Why this example?** The simplest yes. Every index holds the same letter.

```text
rohan rohit  ->  DIFFERENT
```

**Why this example?** Same length, different text. Any idea that looks only at the length fails here.

```text
meera Meera  ->  DIFFERENT
```

**Why this example?** The words differ only in case. Any idea that lowercases first fails here.

Let's compare `rohan` and `rohit` by hand, starting from index 0:

- lengths: 5 and 5, equal, so we must look inside;
- index 0: `r` and `r`, equal;
- index 1: `o` and `o`, equal;
- index 2: `h` and `h`, equal;
- index 3: `a` and `i`, **different**. We can stop: the answer is `DIFFERENT`.

Some observations:

- If the lengths differ, the answer is `DIFFERENT` at once.
- Otherwise we walk both words together and stop at the **first** different index.
- If we reach the end with no difference, the words are `SAME`.

### Brute force

That hand run is already an algorithm:

```python
def same_word(a, b):
    if len(a) != len(b):
        return False
    for i in range(len(a)):
        if a[i] != b[i]:
            return False
    return True
```

This is correct, and its cost is `O(length)` per pair. Notice that the length check comes first, so `b[i]` is never read past the end of `b`.

### Optimal

Every language already has this walk built in, tested and fast:

```python
def same_word(a, b):
    return a == b
```

- **C++**: `a == b` compares the text of two `std::string`s.
- **Python** and **JavaScript**: `a == b` (or `===` in JavaScript) compares the text.
- **Java**: `a.equals(b)`. **Never `==`.**
- **C**: `strcmp(a, b) == 0`.

The time is the same as our loop, but there is nothing to get wrong.

A wrong turn worth seeing, and the biggest string trap in Java: writing `a == b`. For two `String` objects, `==` asks "are these the same object in memory?", not "do they hold the same text?". Two words read from input are always two new objects, so `meera == meera` is false and the program prints `DIFFERENT` for every equal pair. It can even pass a quick test in your own code, because two string literals written in the program may share one object. **Lesson: in Java, compare text with `equals`; keep `==` for numbers and characters.**

> **Note:** The C++ and Java code look almost the same here, but they mean different things. When you switch languages, the meaning of `==` on strings is one of the first things to check.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Java: `equals`, not `==`? Yes.
- No lowercasing anywhere? Yes, because case matters.
- Is the output spelled `SAME` / `DIFFERENT`, in capitals? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each pair, what `sameWord` returns, and what is printed.

[[visual:same-word-dry-run]]

### What is the time complexity?

A text comparison stops at the first difference, so it costs at most `O(length)`. Over all pairs the time complexity is `O(t · |s|)`, which is the size of the input.

### What is the space complexity?

`O(1)` extra, besides the two words being read.

### Interesting observations

- The built-in comparison does exactly our brute-force walk. Knowing what it does inside tells you its cost.
- Checking the length first is a cheap way to say `DIFFERENT` early, and it keeps every index safe.
- Equal text and equal objects are two different ideas. Java makes you choose; C++ and Python choose text for you.
- A comparison of two long equal words must look at every letter, because the last letter could still differ. That is why the worst case is the full length, not 1 step.

### Common mistakes

- Java `a == b` for strings.
- Comparing only the lengths.
- Lowercasing both words when case matters.
- In C, writing `a == b` on two `char` arrays, which compares their addresses.

### Edge cases our tests check

Equal one-letter words, the longest words of 30 letters that differ only in the last letter, words that differ only in case, one word being the start of the other, the same letters in a different order, and many equal pairs in a row.

### Interview follow-ups

- "Compare without caring about case." Lowercase both first, or use `equalsIgnoreCase` in Java.
- "Tell which word comes first in the dictionary." That needs `compare` / `compareTo`, the next problem in this chapter.
- "Many names, find whether any two are equal." Comparing every pair works but is slow; later chapters show sorting and hashing for this.

**Reflection links a new idea to an old one: comparing two strings is the same index walk as comparing two arrays, and the language's `==` or `equals` simply does that walk for us.**
