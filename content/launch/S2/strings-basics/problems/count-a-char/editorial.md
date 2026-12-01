## Problem

**You get one full line of text and one character `c`. Print how many times `c` appears in the text, case-sensitive. Write the function `countChar(text, c)`.**

```text
Input                         Output
Aman and Ravi ate a mango     6
a
```

The small `a` appears once in each of the six words. The capital `A` at the start is a different character, so it does not count.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. With text input, the first question is: "Is it one word or a full line?" It decides how you read the input, before any logic.

Let's break the statement into its **key parts**:

- The text is a **full line**. It can have **spaces**, and every word counts.
- `c` is **one character** on the next line.
- We print **one number**: the count.
- The count is **case-sensitive**: `a` and `A` are different characters (codes 97 and 65).
- If `c` never appears, the answer is **0**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int countChar(const string& text, char c) {
    int count = 0;
    // look at every index of text
    return count;
}
```

We don't know the loop yet. But we know what goes in (the text and one character), what comes out (a number from 0 up to the length), and that `count` starts at 0.

### Questions about the text

- Can it have spaces? **Yes**, between words. That is why we must read the whole line.
- How long can it be? **Up to 2·10^5 characters.** One pass over it is fast.
- Which characters can appear? **Any printable character**: letters, digits, symbols like `.` and `+`, and spaces.
- Can `c` be a space? **No.**

> **Note:** In C++, `cin >> text` reads only up to the first space. A full line needs `getline(cin, text)`. In Java, `readLine()` gives the whole line. In Python, read the line as it is.

### Questions about the output

- One number. `0` is a normal answer.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
Aman and Ravi ate a mango, c = a   ->  6
```

**Why this example?** It has spaces, so it checks that we read the whole line, and it has a capital `A`, so it checks case.

```text
Mr. Rao paid Rs. 500., c = .       ->  3
```

**Why this example?** `c` is a symbol, and one of the dots is at the very last index. Both are places where shortcut tricks fail.

```text
banana bread, c = z                ->  0
```

**Why this example?** `c` does not appear. The answer must be `0`, not an error or an empty line.

Let's run the first example by hand, starting from index 0:

- index 0: `A`. Is it `a`? No, `65` is not `97`. count stays 0.
- index 1: `m`. No.
- index 2: `a`. Yes, count = 1.
- index 3: `n`. No. Index 4: a space. No.
- index 5: `a`. Yes, count = 2.
- ... and so on: the hits are at indexes 2, 5, 10, 14, 18 and 21, so the count ends at 6.

Some observations:

- We must look at **every** index. Any character could be `c`.
- One comparison per index is enough. Nothing needs to be stored except the count.
- Spaces are just characters. They never equal `c`, so they need no special case.

### Brute force

A direct idea in Python: cut out each one-character substring and compare it with `c`.

```python
count = 0
for i in range(len(text)):
    if text[i:i + 1] == c:
        count += 1
```

This is correct. But each step makes a small new string, when comparing one character is enough.

### Optimal

Compare characters directly, with one counter:

```python
def count_char(text, c):
    count = 0
    for i in range(len(text)):
        if text[i] == c:
            count += 1
    return count
```

A wrong turn worth seeing: in Java, a "smart" one-line answer is `text.split(String.valueOf(c)).length - 1`, the number of pieces minus one. It breaks in two ways. `split` reads its argument as a regular expression, so `"."` means "any character" and `"+"` even throws an exception. And `split` drops empty pieces at the end, so a `c` at the last index is not counted. **Lesson: a plain loop says exactly what you mean. Use library shortcuts only when you know their rules.** Another slip is lowercasing everything "to be safe", which counts the capital `A` too.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we read the **whole line**, not one word? Yes: `getline` in C++, `readLine` in Java.
- Does `count` start at 0 and grow by 1 per match? Yes.
- Do we compare characters exactly, with no case change? Yes.
- Does the loop cover index 0 up to the last index? Yes: `i < n`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: every time the loop finds `c`, the count goes up.

[[visual:count-char-dry-run]]

### What is the time complexity?

One comparison for each of the `n` characters, so the time complexity is `O(n)`. Reading the line is also `O(n)`.

### What is the space complexity?

`O(1)` extra: one counter and one index.

### Interesting observations

- This is the same "count the matches" loop we wrote for arrays. A string is a row of characters.
- The hard part of this problem is the **input**, not the loop. Reading a full line is a skill of its own.
- C++ has `count(text.begin(), text.end(), c)` and Python has `text.count(c)`. They do the same walk; knowing the loop tells you their cost.

### Common mistakes

- `cin >> text` in C++, which reads only the first word.
- Lowercasing the text or `c`.
- Using `split` to count, which fails for symbols and for a `c` at the end.
- Starting the loop at index 1 or stopping before the last index.

### Edge cases our tests check

A text of one character, the longest text of 2·10^5 characters with the answer 0 and with every character equal to `c`, `c` at the first and last index, `c` as a regex symbol like `+` or `*`, `c` as a digit, several spaces between words, and both cases of one letter.

### Interview follow-ups

- "Count without caring about case." Lowercase both the text and `c` first; now it is what the problem wants.
- "Count every letter at once." Use a count array of 26 boxes, the same idea as the frequency arrays chapter.

**Reflection links a new idea to an old one: counting a character is the counting loop from arrays, and the new skill is reading a whole line so that no word is lost.**
