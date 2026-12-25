## Problem

**How do you remove extra marks only from the ends of a label and change every underscore?**

```text
Input         Output
##Room_12..   Room-12
```

In `##Room_12..` the two hashes and the two dots are at the ends, so they go. The underscore is inside and becomes a hyphen, giving `Room-12`.

## Understand The Problem

- Marks can come in any mix, such as `.#.`.
- A mark that has a letter on both sides is part of the label and stays.

> **Note:** the label can become completely empty.

## Coming Up With The Solution

### Example 1: a label wrapped in mixed marks

Take `.#.C#2_d#.`. From the left remove `.`, then `#`, then `.`, and stop at `C`. From the right remove `.`, then `#`, and stop at `d`. We have `C#2_d`. The `#` inside stays. Now change `_` to `-` and get `C#2-d`.

**Why this example?** it shows that the marks at the ends are removed one after another in any order, while the inside is safe.

### Brute force

Remove one mark from an end while the end holds a mark, then copy the text letter by letter and swap the underscore. It is correct but long, and every cut makes a new string.

### Optimal

`label.strip("#.")` removes every `#` and `.` from both ends, in any order, and stops at the first other character. The text in the argument is a set of characters, not a word. Then `replace("_", "-")` changes all underscores. Neither call changes the old string; each returns a new one, so we return the result of the chain.

## Writing The Solution

Read the input, call `clean_label`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: using `replace` to delete the marks, which also deletes the ones in the middle.

**Use `strip` for the ends and `replace` for everywhere.**
