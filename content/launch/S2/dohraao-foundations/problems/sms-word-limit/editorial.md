## Problem

**Each message is a line of words with single spaces. We must cut it greedily into SMS parts of at most 160 characters, never breaking a word, with one space between words inside a part, and print the number of parts.**

```text
Input                                         Output
2                                             2
<a message of 188 characters, 34 words>       1
OK
```

The first message fills one part with exactly 160 characters, and the last 4 words make a second part of 27 characters. `OK` fits in one part. (The real samples are below the statement; long lines are shortened here.)

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later. Polya's second step is "plan", but a plan built on a misread rule is wasted, so let's pin the rule down first.

> **Note:** This is a revision problem, so the statement does not name the tool. Picking the tool is part of the work. Read the words slowly and ask which pattern they point to.

Let's break the statement into its **key parts**:

- The input is **whole lines**. A message has spaces in it, so reading word by word would lose the line breaks between messages.
- Inside a part, two words are joined by **one space**, and that space **counts**.
- A part may be **exactly 160** characters. Only **more than 160** forces a new part.
- The cut is **greedy**: fill the current part as much as possible, in order.
- The space between two parts is **not counted**: a new part starts with the word itself.

We write the whole program ourselves, so let's write its shape first:

```cpp
int countParts(const vector<string>& words) {
    // parts = 1, length = size of the first word
    // for every next word: fits with its space? add it; else start a new part with it
}

int main() {
    // read t, then eat the rest of the first line
    // for each message: read the whole line, split it into words, print countParts(words)
    return 0;
}
```

### Questions about the input

- Can a message be empty? **No**. It has at least one word.
- Can a word be longer than 160? **No**. So every word fits in a part of its own.
- Can there be two spaces in a row? **No**, single spaces only, and no space at either end.
- Can words have digits and punctuation? **Yes**: `7:15`, `Rs.500` and `Dhanyavaad!` are words too. Only their length matters.

### Questions about reading

- In C++, after `cin >> t`, the rest of line 1 (just the newline) is still waiting. A `getline` right away returns an **empty** string. We must eat it first.
- In Java, `in.nextInt()` reads `t`, and then `in.nextLine()` gives the next whole line.

## Coming Up With The Solution

Let's look at a few examples first.

```text
"OK"   ->  1
```

**Why this example?** The smallest message: one word, one part.

```text
a message of exactly 160 characters   ->  1
```

**Why this example?** It sits right on the limit. "At most 160" means it fits in one part. A `<` instead of `<=` gives 2.

```text
two words of 80 letters each          ->  2
```

**Why this example?** `80 + 1 + 80 = 161`. Without the space, `80 + 80 = 160` seems to fit. The joining space is what pushes the second word out.

Some observations:

- We never need the text of a part, only its **length**. One number `length` describes the current part.
- Adding word `w` to a non-empty part makes the length `length + 1 + len(w)`. The `1` is the joining space.
- Starting a new part with `w` makes the length `len(w)`, with no space in front.
- This is "story to code": the story gives the rule, and the code is one `if` inside one loop over the words.

### Brute force

Really build each part as a string, and start a new one when the joined text would pass 160 characters:

```python
for w in words:
    candidate = w if current == "" else current + " " + w
    if len(candidate) <= 160:
        current = candidate
    else:
        parts.append(current)
        current = w
```

This is correct and easy to trust, because it does what the phone does. But `current + " " + w` copies the whole part every time: up to 160 characters per word. It works, yet it builds text nobody reads.

### Optimal

Keep only the length. `parts = 1`, `length = len(words[0])`. For every next word `w`: if `length + 1 + len(w) <= 160`, add it: `length += 1 + len(w)`. Else `parts += 1` and `length = len(w)`.

Let's run it by hand on the message "Bhaiya, kal ki train 2 ghante late hai. ..." (sample 1, message 3), starting from word 0:

- Word 0, `Bhaiya,`: `length = 7`, `parts = 1`.
- Each next word adds its length plus 1. After the word `raat` (word 29) the length is exactly `160`. It still fits, because `160 <= 160`.
- Word 30, `ko`: `160 + 1 + 2 = 163 > 160`. New part: `parts = 2`, `length = 2`.
- The words `hi`, `banayein.` and `Dhanyavaad!` fit easily. The second part is 27 characters.
- Print `2`.

A wrong turn worth seeing: in C++, `cin >> t;` followed by `getline(cin, line);` reads an empty line first. The code prints `0` for it, then every answer is one message late. **Lesson: when a problem mixes numbers and whole lines, eat the rest of the number's line before the first `getline`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the check include the joining space, `length + 1 + len(w)`? Yes.
- Is the check `<= 160`, so a part of exactly 160 fits? Yes.
- Does a new part start with `length = len(w)`, with no space? Yes.
- Is the rest of the first line eaten before reading messages in C++? Yes.
- Does the Java code read each message with `nextLine()`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: every time a new SMS part starts, and each printed count.

[[visual:sms-word-limit-dry-run]]

### What is the time complexity?

Each word is looked at once, with `O(1)` work, so the time complexity is `O(total length)` of all messages: at most `5·10^5` characters.

### What is the space complexity?

`O(L)` for one line and its words. The counting itself needs two numbers.

### Interesting observations

- The answer depends only on the word lengths, never on the letters.
- Greedy is right here because the rule itself is greedy: the phone fills each part before starting the next.
- The space belongs to the word that is **added**, not to the word that starts a part. That one idea removes every special case.

### Common mistakes

- Forgetting the joining space, so parts seem shorter than they are.
- Using `< 160`, which splits a part of exactly 160.
- Counting a space at the start of a new part.
- The `getline` after `cin >> t` trap in C++.
- Reading word by word with `cin >>` and losing where each message ends.

### Edge cases our tests check

A one-word message, a message of exactly 160 characters, parts of exactly 159 and 160 characters, words of 160 characters, many one-letter words, digits and punctuation in words, and many long messages.

### Interview follow-ups

- "Print the parts themselves." Keep the start word of each part, and join the words when a part closes.
- "Each part ends with a counter like ` (1/3)`." Now the room per part depends on the total number of parts: try a guess for the total, count again, and repeat until the guess is stable.

**Reflection links a new idea to an old one: reading whole lines and splitting them into words is the string chapter's tool, and the part counter is the same running-length idea as a streak.**
