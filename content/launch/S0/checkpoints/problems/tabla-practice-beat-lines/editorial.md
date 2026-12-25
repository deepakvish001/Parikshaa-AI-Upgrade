## Problem

**Print two beats in two layouts: with spaces and with a hyphen.**

```text
Input     Output
dha tin   dha tin dha
          dha-tin
```

The beats are dha and tin. Line 1 is the first, the second and the first again. Line 2 is the two beats with a hyphen between them.

## Understand The Problem

- Each beat is one word of small letters.
- Line 1 has three words and two spaces.
- Line 2 has two words and one hyphen.

> **Note:** Do not leave a space before or after the hyphen.

## Coming Up With The Solution

### Example 1: the beats ta and ke

Say the input is `ta ke`. For line 1 we write the first beat, a space, the second beat, a space and the first beat again. That gives `ta ke ta`. For line 2 we write `ta`, a hyphen and `ke`, which gives `ta-ke`.

**Why this example?** Both lines use the same two words, so you can see that only the order and the separator change.

### Brute force

Put the words in a new string one piece at a time, adding a space or a hyphen between them, and print the finished string. It is simple and safe.

### Optimal

Each output line is one print. Use the variables without quotes and put the separators inside the quoted part. In Python an f-string does this well, in C++ you chain the pieces with `<<`, in C you write them in the format of `printf`, and in Java and JavaScript you can join the pieces in one string.

## Writing The Solution

The input is already read for you. Write the rest in place of the comment.

[[code-tabs]]

## Testing / Reflection

[[visual:tabla-practice-beat-lines-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: printing the two beats with a comma in Python and expecting a hyphen. A comma gives a space. You must write the hyphen yourself.

**The separator is part of the output, so write it exactly.**
