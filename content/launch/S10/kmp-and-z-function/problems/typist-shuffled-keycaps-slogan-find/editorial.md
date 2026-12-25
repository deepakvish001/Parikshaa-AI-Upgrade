## Problem

**Count the parts of the page that could be the slogan typed with shuffled letter keys, and give the first start.**

```text
Input         Output
aba7          2 1
xyx7aca7qq7
```

The slogan `aba7` has the shape "letter, another letter, the first one again, then 7". `xyx7` at position 1 and `aca7` at position 5 have this shape.

## Understand The Problem

- The letter change is one-to-one, so equal letters stay equal and different letters stay different.
- Digits are compared as they are.
- Each place may use its own change of letters.

> **Note:** Trying all letter changes is hopeless. Look for something in a string that a change of letters cannot alter.

## Coming Up With The Solution

### Example 1: codes on a small page

The codes of `abab` are 0, 0, 2, 2. The page `cdcd` has the same codes, so it fits. For the slogan `ab` on the page `xyx`, the codes of `xyx` are 0, 0, 2. The window `yx` carries the codes 0 and 2, but the 2 points before the window, so it is read as 0.

**Why this example?** It shows the one trap: a code in the page may remember a letter that is outside the window.

### Brute force

Try every start and build the two maps letter by letter. With a slogan of 50000 equal letters on a page of 100000 this is over 2 billion steps.

### Optimal

Write for each letter the distance back to its previous copy, or 0. Digits get their own negative codes. Two strings of equal length fit exactly when the codes agree, after turning distances that leave the string into 0. Now this is ordinary matching. When `k` codes are matched and the next page code is `v`, read it as 0 if `v > k`. Build the fall-back table on the slogan with the same rule, then scan the page.

## Writing The Solution

Read the input, call `findSlogan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:typist-shuffled-keycaps-slogan-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: comparing raw page distances, or renaming the digits too.

**When names may change, match the pattern of repeats instead of the letters.**
