## Problem

**How do you turn messy lines into one tidy line of names?**

```text
Input           Output
3               Ravi Kumar | Meena
  Ravi Kumar

Meena
```

The first line becomes `Ravi Kumar`, the second has nothing and is dropped, and `Meena` follows the separator.

## Understand The Problem

- A line can be empty or hold only spaces; both give no name.
- The separator goes between names only, never at the start or at the end.

> **Note:** `strip` never touches the spaces in the middle of a name.

## Coming Up With The Solution

### Example 1: three rough lines

Take the lines `" Om"`, `"  "` and `"Lila "`. Stripping gives `Om`, an empty String and `Lila`. The empty one is not added to the list. Joining the list of two names gives `Om | Lila`.

**Why this example?** it shows that a line of only spaces must vanish together with its separator.

### Brute force

Find the first and last letter of every line with an index loop, copy that part and add a bar before every name except the first. It runs in time linear in the text, which is fine for two thousand lines, but the hand work invites off by one mistakes.

### Optimal

Java already has the tools. `strip` returns a new String without the white space at both ends; the old String stays as it was, so you must keep the returned value. Put every non-empty result in an `ArrayList`. If the list is empty, return `(nobody)`, otherwise return `String.join` with the separator, which places it between items only.

## Writing The Solution

Read the input, call `noticeLine`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(total length).

Common mistake: writing `row.strip();` alone and then using `row`; the cleaned text is thrown away.

**A String method gives you a new String, so always keep what it returns.**
