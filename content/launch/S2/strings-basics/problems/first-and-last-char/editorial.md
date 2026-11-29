## Problem

**For each code word, print its first character, its last character and its length. Write the functions `firstChar(s)` and `lastChar(s)`.**

```text
Input          Output
3              k a 6
kavita         Z Z 1
Z              b 2 5
bus42
```

`kavita` starts with `k`, ends with `a` and has `6` characters. `Z` has one character, so it is both the first and the last. `bus42` ends with the digit `2`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For strings, the first questions are always: can it be empty, and how long can it be?

Let's break the statement into its **key parts**:

- We get `t` **code words**, one per line.
- For each word we print **three things**: the first character, the last character, and the **length**.
- The length is **how many characters** the word has. It is not the last index. This difference is the whole trap of this problem.
- Characters are printed **exactly as they are**. A capital `M` and a small `m` are different characters.

Before any logic, let's write the shape of the code we will fill in:

```cpp
char firstChar(const string& s) {
    // return the character at the front of s
}

char lastChar(const string& s) {
    // return the character at the back of s
}
```

We don't know the body yet. But we know what goes in (one word), what comes out (one character), and that the length comes from `s.size()`.

### Questions about the words

- Can a word be empty? **No**. Every word has at least 1 character.
- How long can a word be? **Up to 50 characters.**
- Which characters can appear? **Letters and digits.** No spaces, so `cin >> s` reads one whole word.
- Can a word have length 1? **Yes**, and then the first and the last character are the same box.

> **Note:** "Can it be empty?" matters a lot for strings. If a word could be empty, `s[0]` would not exist. Here the answer is no, so `s[0]` is always safe.

### Questions about the output

- One line per word, in the order of the input.
- Three values with single spaces: character, character, number.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
kavita   ->  k a 6
```

**Why this example?** It is a normal word. We can count the boxes by eye: `k` at index 0, `a` at index 5, and 6 boxes in all.

```text
Z        ->  Z Z 1
```

**Why this example?** The shortest word. Index 0 and the last index are the same box, so the same character is printed twice.

```text
Madam    ->  M m 5
```

**Why this example?** The two ends look alike but are not the same character. It checks that we print characters as they are and do not change the case.

Let's run `kavita` by hand, starting from index 0:

- index 0: `k`, index 1: `a`, index 2: `v`, index 3: `i`, index 4: `t`, index 5: `a`.
- The indices go from `0` to `5`. There are 6 of them, so the length is `6`.
- The last index is `5`, which is `6 - 1`.

Some observations:

- The first character is **always at index 0**.
- The last character is **always at index `n - 1`**, where `n` is the length.
- The length and the last index differ by exactly 1. **Length counts boxes; an index names one box.**

### Brute force

The most direct idea: walk the whole word, remember the first character you see, keep overwriting a variable `last`, and count the steps.

```python
first = None
last = None
count = 0
for ch in s:
    if first is None:
        first = ch
    last = ch
    count += 1
```

This is correct. But it visits every character to learn three things that sit at places we already know.

### Optimal

We know where both ends are, so we read them directly. Each read is `O(1)`.

```python
def first_char(s):
    return s[0]


def last_char(s):
    return s[len(s) - 1]
```

A wrong turn worth seeing: many people first write `s[len(s)]` for the last character, because "the last one is number `n`". For `kavita` that asks for index 6, and there is no box 6. In Java, `s.charAt(s.length())` stops the program with `StringIndexOutOfBoundsException`. In C++, `s[s.size()]` gives the hidden end marker `'\0'`, so the program prints an invisible character and gets Wrong Answer. Python raises `IndexError`. **Lesson: the last index is `n - 1`. Write it as a rule and check it on a word of length 1.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the index for the last character `n - 1` and not `n`? Yes.
- Do we print the length `n` and not `n - 1`? Yes.
- In C++, do we cast `(int)s.size()` before subtracting? Yes, because `s.size()` is unsigned.
- Does a word of length 1 work? `s[0]` and `s[1 - 1]` are the same box, so yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the word, its length, both ends, and the printed line.

[[visual:first-last-dry-run]]

### What is the time complexity?

Each word needs three `O(1)` reads, so the time complexity is `O(t)` for the logic. Reading the input is `O(total length)`, because the program must read every character once.

### What is the space complexity?

`O(1)` extra for the logic, plus the word being read and the output text.

### Interesting observations

- The same rule works for arrays: first is `a[0]`, last is `a[n - 1]`. A string is a row of characters.
- The length is not stored in a box of the string. We ask for it with `s.size()` or `s.length()`.
- In C++, `s.back()` and `s.front()` also give the two ends, but only on a non-empty string.

### Common mistakes

- Reading `s[n]` instead of `s[n - 1]`.
- Printing `n - 1` as the length.
- Changing the case of a letter by mistake, for example lowercasing the word first.
- Writing `s.length` without brackets in Java. For a `String`, `length()` is a method.

### Edge cases our tests check

Words of length 1, words of length 2, the longest words of 50 characters, words made only of digits, words whose two ends are equal, and words whose ends are the capital and small form of one letter.

### Interview follow-ups

- "What if the word could be empty?" Check the length first and print something special before reading `s[0]`.
- "Print the second and the second-last character." They are `s[1]` and `s[n - 2]`, and now a word needs at least 2 characters.

**Reflection links a new idea to an old one: a string is an array of characters, so the first box is 0 and the last box is `n - 1`, exactly as before.**
