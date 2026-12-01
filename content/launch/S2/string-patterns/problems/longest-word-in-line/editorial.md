## Problem

**One line of small-letter words, with any number of spaces between them and maybe at the ends. Print the longest word and its length; on a tie, the first one. Write `longestWord(line)`.**

```text
Input:  "chai  and  samosa at   the canteen"
Output: canteen 7
```

The words have 4, 3, 6, 2, 3 and 7 letters. `canteen` is the longest. The double and triple spaces do not matter.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask about ties every time you are asked for "the biggest" or "the longest". Here the answer is in the statement: the first one wins. That one rule decides between `>` and `>=` in your code.

Let's break the statement into its **key parts**:

- We get **one whole line**, so we read the full line, spaces included.
- Words are separated by **one or more spaces**, and spaces can sit at the **start and the end**.
- We want the **longest word**, and we print **the word and its length**.
- On a tie, the **first** longest word wins.

Before any logic, let's write the shape of the code we will fill in:

```cpp
string longestWord(const string& line) {
    // read the words one by one,
    // keep the longest so far, return it
}
```

We don't know the body yet. But we know what goes in (one line), what comes out (one word), and that we need two old ideas: splitting a line into words, and "best so far".

### Questions about the line

- Can the line be only spaces? **No**. At least 1 word.
- Several spaces between words? **Yes.**
- Spaces at the start or the end? **Yes.**
- Capital letters or digits? **No**. Only small letters.
- How long? **Up to 10^5 characters**, so one word can be very long.

> **Note:** The answer is a word, not an index. Returning the word itself (a string) keeps the code simple, and the program prints its length with `size()` or `length()`.

### Questions about the output

- The word, one space, the length. Always one line, because there is always at least one word.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
"a bb ccc dddd"   ->  dddd 4
```

**Why this example?** The simplest case: single spaces, and every word longer than the one before. It also puts the answer **last**, with no space after it, which catches code that only looks at a word when it meets a space.

```text
"  rain   train brain "  ->  train 5
```

**Why this example?** A tie: `train` and `brain` both have 5 letters. The first one must win. It also has spaces at both ends.

```text
"pen ink cap"     ->  pen 3
```

**Why this example?** Every word ties. The answer is the very first word, so code that lets later words replace it on a tie prints `cap`.

We will hand run `"  rain   train brain "`, because it has both the tie and the extra spaces.

Some observations:

- We must see **every** word. The longest can be anywhere.
- We only need to remember **one** word: the best so far.
- A word that is **equally long** must not replace the best, or the last one would win.

### Brute force

Store all the words in a list. First pass: find the biggest length. Second pass: print the first word with that length.

```python
words = line.split()
top = max(len(w) for w in words)
for w in words:
    if len(w) == top:
        print(w, top)
        break
```

This is correct. But it walks the words twice and keeps all of them in memory, when one pass with one remembered word is enough.

### Optimal

Read the words one at a time with a word reader (`ss >> w` on a `stringstream` in C++, `StringTokenizer` in Java, `split()` in Python). Keep `best`, starting as an empty string. For each word, replace `best` only when the word is **strictly longer**.

```python
def longest_word(line):
    best = ""
    for w in line.split():
        n = len(w)
        if n > len(best):
            best = w
    return best
```

Let's run it by hand on `"  rain   train brain "`, from the first word:

- The reader skips the two spaces and gives `rain`, `n = 4`. Is `4 > 0`? Yes. `best = rain`.
- It skips three spaces and gives `train`, `n = 5`. Is `5 > 4`? Yes. `best = train`.
- It gives `brain`, `n = 5`. Is `5 > 5`? **No.** `best` stays `train`.
- The trailing space gives nothing. We print `train 5`.

> **Note:** Starting `best` as an empty string works because every real word has at least 1 letter, so the first word always wins the first comparison. This is the string version of "start the best from the first element".

A wrong turn worth seeing: some people split the line by hand. They find each space with `indexOf(' ')` and check the piece before it. On `"a bb ccc dddd"` the pieces before the spaces are `a`, `bb` and `ccc`, and then there are no more spaces, so `dddd` is never checked: the code prints `ccc 3`. **Lesson: when you cut a line at separators, the last piece has no separator after it. A word reader handles that for you.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we read the whole line with `getline` / `readLine`? Yes.
- Is the comparison strict `>`? Yes, so the first longest word stays.
- Does `best` start empty, not as some fixed word? Yes.
- Do we print the length of `best`, not of the last word read? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each word's length, and every time the best word changes.

[[visual:longest-word-dry-run]]

### What is the time complexity?

The reader passes over each character once, and each comparison is `O(1)`, so the time complexity is `O(length of the line)`. Copying a new best word costs its length, and those copies add up to at most the line length too.

### What is the space complexity?

`O(1)` extra besides the current word and the best word.

### Interesting observations

- This is the "best so far" loop from arrays, with words in place of numbers and length as the score.
- The tie rule chose the operator: `>` keeps the first, `>=` keeps the last.
- The word reader quietly solved the spacing problem, so the logic never mentions spaces.

### Common mistakes

- Using `>=`, which prints the last of the longest words.
- Cutting the line at spaces by hand and forgetting the piece after the last space.
- Reading with `cin >> line` in C++, which reads only the first word.
- Printing the length of the last word read instead of the best word.

### Edge cases our tests check

A three-way tie, every word the same length, the longest word first or last, a single word after spaces, one word of 10^5 letters, a line of 50,000 one-letter words, and long lines where the longest word is the very last one.

### Interview follow-ups

- "Print the last longest word instead." Change `>` to `>=`.
- "Print all the longest words." Two passes: find the biggest length, then print every word with it.

**Reflection links a new idea to an old one: the longest word is the old maximum with a tie rule, and the tie rule is just the choice between `>` and `>=`.**
