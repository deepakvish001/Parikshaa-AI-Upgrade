## Problem

**How do you edit a text while every older version stays readable?**

```text
Input         Output
Lunch         Lunch
4             LUNCH
up - -        LUNCHToday
add Today -
show 0
show 1
```

The first notice `Lunch` is still printed by `show 0` after two edits, `show 1` prints `LUNCH`, and the last line is the newest draft.

## Understand The Problem

- Draft numbers start at `0`, and only edits make new drafts.
- `swap` works on exact characters, so a capital letter and a small one are different.

> **Note:** keeping the old drafts costs nothing extra in your function, because nobody can change them.

## Coming Up With The Solution

### Example 1: two edits and a look back

Start with `pin`. `swap i a` gives `pan`, a second String; `pin` is still in the list. `add s -` gives `pans`, a third String. `show 0` prints `pin` and `show 1` prints `pan`.

**Why this example?** each edit reads the newest draft and leaves every earlier one as it was.

### Brute force

Make the new draft with a loop that looks at one character at a time and glues the result together. It is correct, but gluing with `+` in a loop copies the text again and again, and Java already has each of these edits.

### Optimal

A Java String is immutable: no method can change its characters. So `toUpperCase`, `toLowerCase`, `replace` and `+` all build a new String and hand it back. Return exactly that value. The list in the program then holds a separate draft for every edit, and no copying by hand is needed to protect the old ones.

## Writing The Solution

Read the input, call `edit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length of drafts) and the extra space is O(total length of drafts).

Common mistake: calling `draft.toUpperCase()` on a line of its own and returning `draft`, which is still the old text.

**A String is never edited, only replaced by a new one.**
