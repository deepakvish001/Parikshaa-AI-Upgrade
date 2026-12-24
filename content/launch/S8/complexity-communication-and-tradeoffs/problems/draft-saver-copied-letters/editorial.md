## Problem

**Find how many letters the app copies in total while the keys are pressed.**

```text
Input    Output
hi<!ok   7
```

The draft lengths after the six keys are 1, 2, 1, 0, 1 and 2. Each save copies that many letters, so the total is 7.

## Understand The Problem

- A save happens after every key, even one that changes nothing.
- `<` on an empty draft leaves the length at 0.
- `!` makes the length 0 at once.

> **Note:** The question is about cost, not about the text. We never need to know which letters are in the draft.

## Coming Up With The Solution

### Example 1: a word with one correction

Press `c`, `a`, `b`, `<`, `t`. The lengths are 1, 2, 3, 2 and 3. The total is 11, although the final word has only 3 letters.

**Why this example?** It shows that the copy cost grows much faster than the message itself.

### Brute force

Keep the draft and really copy it after every key. For 100000 letters in one message this is about 5 billion letter copies. This is the hidden cost of building a new string inside a loop.

### Optimal

A copy of a draft with `length` letters costs `length`. So keep one number for the length. A letter adds 1, `<` takes 1 away if the length is above 0, and `!` sets it to 0. After each key, add the length to the total. In an interview, say it in two lines: the app pays O(n^2) in the worst case, and counting it takes O(n).

## Writing The Solution

Read the input, call `copiedLetters`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:draft-saver-copied-letters-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: keeping the total in `int`. It can reach about 5 billion, which needs `long long` or `long`.

**Every copy has a price equal to its size, even when it hides in one short line of code.**
