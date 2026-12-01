## Problem

**We get `k` shortcuts with their full forms, and one message line. We print the message again, with every word that is exactly a shortcut replaced by its full form. Parts of longer words are never replaced.**

```text
Input                                   Output
3                                       good-morning sir you sent the update on gmail take-care
gm good-morning
u you
tc take-care
gm sir u sent the update on gmail tc
```

The words `gm`, `u` and `tc` are shortcuts, so they change. The words `update` and `gmail` contain shortcut letters, but they are not shortcuts, so they stay.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a revision problem, so the statement does not name the tool. Picking the tool is part of the work. The words "whole word" and "exactly" are the clue here.

Let's break the statement into its **key parts**:

- First a **dictionary**: `k` lines, each with a **shortcut** and its **full form**.
- Then **one message line** of lowercase words with **single spaces**.
- A word changes only when it is **exactly equal** to a shortcut. Equal means same length and same letters.
- The output keeps the **order** of the words and puts **single spaces** between them.

We write the whole program ourselves, so let's write its shape first:

```cpp
int main() {
    // read k, then k pairs: shorts[i] and fulls[i]
    // eat the end of the last pair's line, then read the message line
    // for each word of the message:
    //     compare it with every shortcut; if one is equal, write its full form
    //     otherwise write the word itself
    // print the pieces with single spaces
    return 0;
}
```

### Questions about the input

- How many shortcuts? **At most 50**. A loop over all of them for every word is cheap.
- Can two shortcuts be the same? **No**. So at most one shortcut matches a word.
- Can the message have double spaces or spaces at the ends? **No**. Single spaces only, and the line starts and ends with a letter.
- Is the message read as a whole line? **Yes**. It is the last line of the input.

### Questions about the output

- One line: the message with the words replaced.
- Can a full form contain a space? **No**. It may have hyphens, like `take-care`, so each piece is still one word.

## Coming Up With The Solution

Let's look at a few examples first.

```text
shortcut: gm good-morning      message: gm sir      ->  good-morning sir
```

**Why this example?** It is the plain case. One word is a shortcut, one is not.

```text
shortcut: gm good-morning      message: my gmail id      ->  my gmail id
```

**Why this example?** `gmail` starts with `gm`. A text search would find `gm` inside it, but the word is not the shortcut. Nothing changes.

```text
shortcuts: ok okay, brb be-right-back      message: okay ok brb ok brbb
        ->  okay okay be-right-back okay brbb
```

**Why this example?** `okay` is already a full form and stays. `ok` appears twice and is replaced both times. `brbb` is one letter longer than `brb`, so it is a different word.

Some observations:

- The message is made of **words**, and every decision is about one whole word. So we split the line into words first, and compare words, not letters.
- Comparing two strings with `==` in C++ or `equals` in Java checks the **length and every letter**. That is exactly "the whole word is the shortcut".
- With at most 50 shortcuts, we do not need anything clever: for each word, a loop over the `k` shortcuts.

### Brute force

The most direct idea: for every shortcut, walk the whole message and replace the words that match it. We must mark a replaced word as done, so a later shortcut does not touch it again.

```python
for short, full in pairs:
    for j in range(len(words)):
        if not done[j] and words[j] == short:
            words[j] = full
            done[j] = True
```

This is correct. It walks the message `k` times, which is fine here, but it needs the extra `done` array and it is easy to forget it.

### Optimal

Turn the loops around. Walk the message **once**. For each word, look through the `k` shortcuts. If one is equal, the piece is its full form; if none is equal, the piece is the word itself. A small function keeps it clean:

```python
def expand_word(w, shorts, fulls):
    for i in range(len(shorts)):
        if w == shorts[i]:
            return fulls[i]
    return w
```

Each word is looked at once, so nothing can be replaced twice.

Let's run it by hand on the first sample, starting from word 0:

- Word 0 is `gm`. It equals `shorts[0]`, so the piece is `good-morning`.
- Word 1 is `sir`. No shortcut is equal, so the piece is `sir`.
- Word 2 is `u`. It equals `shorts[1]`, so the piece is `you`.
- Words 3 and 4 are `sent` and `the`. They stay.
- Word 5 is `update`. It is not equal to `u`: the lengths differ. It stays.
- Words 6 and 7 are `on` and `gmail`. They stay.
- Word 8 is `tc`. The piece is `take-care`.

Joined with single spaces, that is the expected output.

> **Note:** In Java, `w == shorts[i]` compares two **references**: are these the same object? A word read from the input is always a new object, so `==` is false even for equal letters. Use `w.equals(shorts[i])`.

A wrong turn worth seeing: many people reach for "find and replace" on the whole message, like `message.replace("gm", "good-morning")`. It is short, and it passes the plain example. But it also changes `gmail` into `good-morningail`, and the shortcut `u` turns `update` into `youpdate`. **Lesson: when the statement says "word", work with words. A text search does not know where a word starts and ends.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- After `cin >> k` and the pairs, do we eat the end of the last pair's line before `getline`? Yes. Otherwise `getline` returns an empty string.
- Do we compare with `==` in C++ and `equals` in Java? Yes.
- Do we build the output with `+=` or a `StringBuilder`, not a new string each time? Yes.
- Do we put a space only **between** pieces, not after the last one? Yes, with a `first` flag.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, word by word: what each word becomes and how the answer grows.

[[visual:sms-shortcuts-dry-run]]

### What is the time complexity?

Each word is compared with at most `k` shortcuts, and one comparison looks at a few letters, so the time complexity is `O(w · k)` for `w` words, plus `O(L)` to read a message of length `L`. With `k ≤ 50` that is a few million letter checks at most.

### What is the space complexity?

`O(L)` for the message and the output, and `O(k)` for the dictionary.

### Interesting observations

- The method is "split into words, then decide per word". The same frame solves many line problems.
- Equal strings means equal length and equal letters. A prefix match is not equality.
- Turning "for each shortcut, for each word" into "for each word, for each shortcut" removed the need for a `done` array.

### Common mistakes

- Replacing text inside longer words with a find-and-replace.
- Java `==` on strings.
- Forgetting to eat the newline after the last pair, so the message reads as empty.
- A space after the last word.

### Edge cases our tests check

A message with no shortcut at all, a message where every word is a shortcut, shortcuts that are prefixes of each other (`u`, `ur`, `urs`), words that hold a shortcut in the middle or at the end, a one-word message, the largest dictionary of 50 shortcuts, and a message of 50,000 characters.

### Interview follow-ups

- "What if there were `10^5` shortcuts?" A loop over all of them for every word is too slow. Sorting the shortcuts and searching, or a hash map, fixes it; both come in later stages.
- "What if full forms could contain other shortcuts?" We still replace each original word once. Say that rule out loud before coding.

**Reflection links a new idea to an old one: this is the word-splitting pattern from the string patterns chapter, with the equality rule from strings basics deciding each word.**
