## Problem

**We get one line of chat. We print it with every run of spaces made one space and every capital letter made small. Digits and punctuation do not change.**

```text
Input                                  Output
Kal   CLASS  at 9AM, Bring  NOTES!     kal class at 9am, bring notes!
```

The three spaces after `Kal` become one, and so do the two after `CLASS` and after `Bring`. `CLASS`, `AM`, `B` and `NOTES` become small. The comma, the `!` and the digit `9` stay.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a revision problem, so the statement does not name the tool. Picking the tool is part of the work. Two rules are hiding in one sentence here: a spacing rule and a case rule. Handle them one at a time.

Let's break the statement into its **key parts**:

- The input is **one whole line**, so we read it with `getline` / `nextLine`, not word by word with a number first.
- Between words there can be **one or more spaces**. The output has **exactly one**.
- **Only capital letters** change. A digit or a `!` is not a letter and must stay.
- A "word" is any group of **non-space characters**: `9AM,` is one word.

We write the whole program ourselves, so let's write its shape first:

```cpp
int main() {
    // read the whole line
    // split it into words; a run of spaces is one gap
    // for each word: turn every 'A'..'Z' into its small letter
    // print the words with one space between them
    return 0;
}
```

### Questions about the input

- Can the line start or end with a space? **No**. So the first and last characters are part of words.
- Can there be other blank characters, like tabs? **No**. Only printable characters and spaces.
- How long can the line be? **Up to 2·10^5 characters.** One walk is fine; a copy of the line for every character is not.
- Can a line have no letters at all? **Yes**, like `100% :)`. It still prints with single spaces.

### Questions about the output

- One line. Single spaces between words, no space at the ends.
- Small letters stay small; capitals become small; nothing else changes.

## Coming Up With The Solution

Let's look at a few examples first.

```text
Kal   CLASS  at 9AM, Bring  NOTES!   ->  kal class at 9am, bring notes!
```

**Why this example?** It has both rules: runs of 2 and 3 spaces, and capitals in every position of a word.

```text
Hello!!!    Party@Raju's   HOUSE :)   ->  hello!!! party@raju's house :)
```

**Why this example?** Punctuation inside and at the end of words, including `@` and `'`. The code must touch letters only.

```text
NOSPACEATALL   ->  nospaceatall
```

**Why this example?** One word, no gap at all. A program that expects at least one space must still work.

Some observations:

- Splitting on "any run of spaces" gives exactly the words. `cin >> w`, `stringstream` or `StringTokenizer` already do that.
- Joining the words with one space then gives the spacing rule for free.
- Small and capital letters are 32 apart: `c − 'A' + 'a'` turns a capital into its small letter. We use it only when `'A' ≤ c ≤ 'Z'`.

### Brute force

The most direct idea for the spaces: while the line contains two spaces in a row, replace them with one.

```python
while "  " in s:
    s = s.replace("  ", " ")
```

Then lowercase every capital. This is correct. But each pass copies the whole line, and with long runs it needs several passes. It also hides the real structure of the line, which is "words and gaps".

### Optimal

Read the line, split it into words, change the letters of each word, and join with single spaces:

1. `getline(cin, line)`.
2. `stringstream ss(line)`, then `while (ss >> w)`: each `w` is a word, whatever the gap before it.
3. In `w`, every `c` with `'A' ≤ c ≤ 'Z'` becomes `c − 'A' + 'a'`.
4. Add `w` to the output, with a space before it unless it is the first word.

Let's run it by hand on the first sample, starting from word 0:

- Word 0 is `Kal`: `K` becomes `k`, so `kal`.
- Word 1 is `CLASS` (the three spaces before it are skipped): `class`.
- Word 2 is `at`: no capitals, stays `at`.
- Word 3 is `9AM,`: `9` and `,` stay, `A` and `M` become small, so `9am,`.
- Word 4 is `Bring`: `bring`. Word 5 is `NOTES!`: `notes!`.

Joined with single spaces: `kal class at 9am, bring notes!`.

> **Note:** In Java, `line.split(" ")` does not skip runs. `"a  b".split(" ")` gives `["a", "", "b"]`, with an empty piece for the extra space. Joining those pieces with `" "` puts the double space back. Use `StringTokenizer`, or skip empty pieces.

A wrong turn worth seeing: the lesson on title case made the **first** letter of each word special, and it is tempting to reuse that code and change only `w[0]`. Then `CLASS` becomes `cLASS`. **Lesson: read which characters the rule talks about. Here it is every capital letter, not the first one.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we read the whole line, spaces included? Yes, with `getline` / `nextLine`.
- Do we change only `'A'..'Z'`? Yes, digits and punctuation are left alone.
- In C++, do we cast back to `char` after the arithmetic? Yes.
- Is the output built with `+=` / `StringBuilder` and printed once? Yes, the line can be `2·10^5` characters.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, word by word: each word with its letters made small.

[[visual:chat-cleaner-dry-run]]

### What is the time complexity?

Every character is read once by the split and once by the letter loop, so the time complexity is `O(L)` for a line of length `L`.

### What is the space complexity?

`O(L)` for the line and the output.

### Interesting observations

- "Make the spacing regular" is the same as "split into words and join with one space".
- Lowercasing is a check plus the `− 'A' + 'a'` shift from the characters chapter.
- The two rules do not touch each other, so we can apply them in any order.

### Common mistakes

- Keeping the runs of spaces, for example with Java `split(" ")`.
- Using `toupper` instead of `tolower`, or lowercasing only the first letter of each word.
- Changing digits or punctuation by applying `+ 32` to every character.
- Building the answer with `s = s + c`, which copies the whole string every time.

### Edge cases our tests check

A line with one word and no space, a line that already has single spaces, runs of up to 60 spaces, a line with no letters at all, a line in all capitals, every printable punctuation mark, and a line of `2·10^5` characters.

### Interview follow-ups

- "What if the line could start or end with spaces?" Splitting already ignores them, so the same code works.
- "Keep the first letter of every sentence capital." Track whether the last word ended with `.`, `!` or `?`.

**Reflection links a new idea to an old one: this is the word-splitting pattern plus the case shift, the two rows of the method table used together.**
