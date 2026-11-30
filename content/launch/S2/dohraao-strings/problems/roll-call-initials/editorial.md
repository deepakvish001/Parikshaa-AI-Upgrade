## Problem

**Each line is a name of 2 or 3 words. We print the last word in capitals, a space, and then the capital first letter of every other word, each followed by a dot.**

```text
Input                  Output
3                      SHARMA R.K.
Rohan Kumar Sharma     NAIR P.
priya nair             VERMA A.R.
AMIT raj VERMA
```

`Rohan Kumar Sharma` has three words, so the surname `SHARMA` gets two initials. `priya nair` has only two, so `NAIR` gets one. The case of the input does not matter: the output is always in capitals.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a revision problem, so the statement does not name the tool. Picking the tool is part of the work. Here two things decide the code: "2 or 3 words" and "one whole line".

Let's break the statement into its **key parts**:

- We get `n` names, **one per line**, after a line with `n`.
- A name has **2 or 3 words**. We must not assume which.
- The **last word** is the surname. It is printed **in capitals**.
- **Every other word** gives one initial: its first letter as a capital, then a dot.

We write the whole program ourselves, so let's write its shape first:

```cpp
int main() {
    // read n, then eat the rest of that line
    // for each of the n lines:
    //     read the whole line and split it into words
    //     the last word, in capitals, is the surname
    //     every word before it gives "first letter in capitals" + "."
    //     print surname, a space, the initials
    return 0;
}
```

### Questions about the input

- How many words can a name have? **2 or 3.** So the number of initials is 1 or 2.
- Can a word be a single letter? **Yes**, like `A K Das`. Its initial is that letter.
- Is the case fixed? **No**. Any mix of small and capital letters.
- Are the names read as lines? **Yes**. The number of words changes from line to line, so reading a fixed number of words per name does not work.

### Questions about the output

- One line per name: `SURNAME`, one space, the initials with no spaces between them.
- Is there a dot after the last initial too? **Yes**: `R.K.`, not `R.K`.

## Coming Up With The Solution

Let's look at a few examples first.

```text
Rohan Kumar Sharma   ->  SHARMA R.K.
```

**Why this example?** The full shape: two initials and a surname, already with capital first letters.

```text
priya nair   ->  NAIR P.
```

**Why this example?** Only two words, and all small letters. A program that always reads three words breaks here, and one that copies the letters as typed prints `nair p.`.

```text
a k das   ->  DAS A.K.
```

**Why this example?** One-letter names. The initial and the whole word are the same letter, which checks that we take `word[0]` and not more.

Some observations:

- We do not need the number of words in advance. If we walk the words, **the last one we see** is the surname, and every one before it is an initial.
- A trick that avoids counting: keep the previous word. When a new word comes, the previous one was not the last, so it gives an initial. When the line ends, the previous word is the surname.
- Making a letter capital is `c − 'a' + 'A'` for `'a' ≤ c ≤ 'z'`, or `toupper`, cast back to `char`.

### Brute force

Handle the two shapes as two separate cases:

```python
words = line.split()
if len(words) == 2:
    out.append(words[1].upper() + " " + words[0][0].upper() + ".")
else:
    out.append(words[2].upper() + " " + words[0][0].upper() + "." + words[1][0].upper() + ".")
```

This is correct for exactly 2 or 3 words. But each shape is written by hand. If the school ever allowed four words, we would add a third case.

### Optimal

Walk the words once and use the "previous word" idea:

1. `surname = ""`, `initials = ""`.
2. For each word `w`: if `surname` is not empty, the old `surname` was not the last word, so add its capital first letter and a dot to `initials`. Then `surname = w`.
3. After the loop, make `surname` all capitals and print `surname + " " + initials`.

The same code works for 2, 3 or any number of words. In Python, `split()` already gives a list, so the Python code takes `words[-1]` as the surname and loops over the words before it. It is the same idea.

Let's run it by hand on `AMIT raj VERMA`, starting from word 0:

- Word 0 `AMIT`: `surname` is empty, so no initial. `surname = AMIT`.
- Word 1 `raj`: `surname` is `AMIT`, so `initials = A.`. `surname = raj`.
- Word 2 `VERMA`: `surname` is `raj`, so `initials = A.R.`. `surname = VERMA`.
- The line ends. `VERMA` in capitals is `VERMA`. Print `VERMA A.R.`.

> **Note:** In C++, `cin >> n` stops right after the number and leaves the newline in the input. The next `getline` then returns an empty string. Eat that rest of the line once, with an extra `getline` or `cin.ignore`, before the loop.

A wrong turn worth seeing: with the sample in mind, many people write `cin >> first >> middle >> last;` in C++ or `first, middle, last = line.split()` in Python. In C++ the second name `priya nair` then takes `AMIT` from the next line as its surname, and every later name is shifted. In Python the program stops with an error. **Lesson: when the number of words changes from line to line, read the whole line, then split it.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we eat the newline after `n`? Yes, before the loop.
- Do we read each name with `getline` / `nextLine`? Yes.
- Is every initial a capital with a dot after it, including the last one? Yes.
- Is the surname changed to capitals letter by letter, with a cast to `char` in C++? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each initial as it is added, and each finished name.

[[visual:roll-call-initials-dry-run]]

### What is the time complexity?

Each character of the input is looked at a constant number of times, so the time complexity is `O(total length)`, which is `O(n)` for names of at most 47 characters.

### What is the space complexity?

`O(1)` extra per name, plus the output text.

### Interesting observations

- "The last word" does not need the word count. Remembering the previous word is enough.
- The same walk serves 2 and 3 words, which is why the brute force's two cases disappear.
- Case does not matter in the input because the output fixes it.

### Common mistakes

- Reading exactly three words per name.
- The empty `getline` right after `cin >> n`.
- Forgetting the dot after the last initial, or putting spaces between initials.
- Printing the surname as typed instead of in capitals.

### Edge cases our tests check

Names of only 2 words and only 3 words, all small letters, all capitals, mixed case inside a word, one-letter names, 15-letter names, a single name, and 10,000 names.

### Interview follow-ups

- "Some names have four or more words." The same walk works without a change.
- "Print the full first name and only the middle initial." Keep the index of each word, and treat index 0 differently.

**Reflection links a new idea to an old one: this is the initials-of-a-name problem with one more rule, the surname, and the "previous word" trick lets one loop do both.**
