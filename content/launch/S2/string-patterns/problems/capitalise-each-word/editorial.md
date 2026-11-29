## Problem

**A line of small-letter words with single spaces. Make the first letter of every word a capital and print the line. Write `capitaliseWords(line)`.**

```text
Input:  happy diwali from the sharma family
Output: Happy Diwali From The Sharma Family
```

Six words, so six letters change. Everything else, the other letters and the five spaces, stays exactly as it was.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, a problem that "changes some characters" is really asking: **which positions change?** Answer that question first, in words, and the code follows.

Let's break the statement into its **key parts**:

- We get **one whole line**, with spaces inside.
- The line is **neat**: exactly one space between words, none at the ends.
- We change **only the first letter of each word**, to a capital.
- Every other character is printed **unchanged**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
string capitaliseWords(const string& line) {
    string s = line;
    // find each first letter and make it a capital
    return s;
}
```

We don't know the body yet. But we know that the output has the same length as the input, so we can **copy the line and change some boxes** in place.

### Questions about the line

- Can the line be empty? **No**. At least 1 word.
- Extra spaces? **No**. One space between words, none at the ends.
- Can a word have one letter? **Yes**, like `i` or `a`.
- Capital letters in the input? **No**, all small.
- How long? **Up to 10^5 characters.**

> **Note:** Making one letter a capital is the characters chapter again: `toupper(c)` in C++, `Character.toUpperCase(c)` in Java, `c.upper()` in Python, or `c - 'a' + 'A'` by hand.

### Questions about the output

- The same line, the same length, with capitals at the start of each word.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
namaste      ->  Namaste
```

**Why this example?** The simplest case: one word, so only index 0 changes. It shows that the first word has **no space before it**.

```text
shubh vivah  ->  Shubh Vivah
```

**Why this example?** Two words. The second capital sits right after the only space, at index 6.

```text
x y z        ->  X Y Z
```

**Why this example?** One-letter words, where the first letter is also the last letter. A solution that capitalises the wrong end of each word still passes this one, so it alone proves nothing.

We will hand run `i am ok`, the second sample. It has a one-letter word at index 0 and two short words after spaces.

Some observations:

- A first letter is either **at index 0** or **right after a space**. There is no other kind.
- We only need to look **one step back** from each index.
- No splitting is needed: the line is neat, so we can work on characters directly.

### Brute force

Split the line into words, build each new word from its capital first letter and the rest, then join them back.

```python
words = line.split()
print(" ".join(w[0].upper() + w[1:] for w in words))
```

This is correct. But it creates a new small string for every word and then glues them together, when we only need to change a few characters of one copy.

### Optimal

Walk a copy of the line once. At each index `i`, ask: is this the first letter of a word? That is true when `i == 0` or `s[i - 1] == ' '`. If yes, make `s[i]` a capital.

```python
def capitalise_words(line):
    s = list(line)
    for i in range(len(s)):
        if i == 0 or s[i - 1] == " ":
            s[i] = s[i].upper()
    return "".join(s)
```

Let's run it by hand on `i am ok`, starting from index 0:

- `i = 0`: index 0, so it starts a word. `s[0] = I`.
- `i = 1`: `s[0]` is `I`, not a space. `s[1]` is a space and stays.
- `i = 2`: `s[1]` is a space, so `a` starts a word. `s[2] = A`.
- `i = 3`: `s[2]` is a letter. `m` stays. `i = 4` is a space and stays.
- `i = 5`: `s[4]` is a space, so `s[5] = O`. `i = 6`: `k` stays.
- The answer is `I Am Ok`.

> **Note:** The condition `i == 0 || s[i - 1] == ' '` is written in that order on purpose. When `i` is 0, the first part is already true, so `s[-1]` is never read. Put the safe check first.

A wrong turn worth seeing: some people write "if the character **after** me is a space, I am at a word boundary". That finds the letter **before** each space, which is the **last** letter of a word, so `shubh vivah` becomes `shubH vivaH`. It passes `x y z` by luck. **Lesson: test with words of at least two letters, or you cannot tell the first letter from the last.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does index 0 get a capital, even though no space comes before it? Yes, `i == 0` is checked first.
- Do we look back with `s[i - 1]`, not forward with `s[i + 1]`? Yes.
- Do all other characters stay the same? Yes, we only touch first letters.
- Do we print the copy, not the original line? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each index that starts a word, and its new capital.

[[visual:capitalise-dry-run]]

### What is the time complexity?

One pass over the line with one look back per index, so the time complexity is `O(length of the line)`.

### What is the space complexity?

`O(length)` for the copy we change and print. In C++ and C we could even change the line itself.

### Interesting observations

- "First letter of a word" is a fact about **position**, not about the letter. We found it by looking one step back.
- This is the same boundary test as counting words by hand. Two problems, one idea.
- Because the output has the same length as the input, editing a copy in place is simpler than building a new string.

### Common mistakes

- Changing only `s[0]`, so only the first word gets a capital.
- Starting the loop at `i = 1` to avoid `s[i - 1]`, and losing the first word's capital.
- Looking at `s[i + 1]`, which capitalises the last letter of each word.
- Testing only with one-letter words, where the first and last letters are the same.

### Edge cases our tests check

One word, one-letter words, equal words, the whole alphabet across three words, 50,000 one-letter words, one word of 10^5 letters, and 20,000 words of four letters each.

### Interview follow-ups

- "The input can have extra spaces and capitals in the middle." Then make every letter small first, and use the same boundary test, which still works with many spaces.
- "Make the rest of each word small, like a proper name." Add an `else` that applies `tolower`.

**Reflection links a new idea to an old one: finding the first letter of each word is the word-start test from counting words, used here to change a letter instead of adding to a count.**
