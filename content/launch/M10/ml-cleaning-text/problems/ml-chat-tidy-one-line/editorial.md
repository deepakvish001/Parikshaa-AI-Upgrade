## Problem

**Write one chat line in small letters, with the listed marks gone and single spaces between the words.**

```text
Input                       Output
2                           "kal milte hain theek"
",?"                        "chai laao"
"Kal  MILTE hain, theek?"
"!"
"  chai LAAO!  "
```

In `Kal  MILTE hain, theek?` the comma turns into a second space after `hain` and the question mark into a space at the end. Splitting and joining leaves `kal milte hain theek`.

## Understand The Problem

- `marks` changes from case to case, so always look at it.
- A listed mark becomes a space. It is not deleted.
- The answer may be empty, and that is a correct answer.

> **Note:** This small step is the first one in almost every text model. If `Kal`, `kal` and `kal,` stay different, the model has to learn the same word three times.

## Coming Up With The Solution

### Example 1: a reply from the milkman

Take the text ` Doodh,DAHI ` with the mark `,`. In small letters it is ` doodh,dahi `. The comma becomes a space: ` doodh dahi `. The words are `doodh` and `dahi`, so the answer is `doodh dahi`.

**Why this example?** There is no space near the comma, so deleting it would give the wrong word `doodhdahi`.

### Brute force

Go through the characters one at a time and remember whether a gap is open. It is correct and quick, only longer to write and easier to get wrong.

### Optimal

After the marks are spaces, only the words matter. `split()` without an argument cuts at every run of spaces and ignores the ends, so it does steps 3 and 4 together. `" ".join(...)` puts one space back between the words.

## Writing The Solution

Read the input, call `tidy_line`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · m) and the extra space is O(n).

Common mistake: Calling `replace("  ", " ")` once. Three spaces then become two, not one.

**Turn marks into spaces, split, and join with one space.**
