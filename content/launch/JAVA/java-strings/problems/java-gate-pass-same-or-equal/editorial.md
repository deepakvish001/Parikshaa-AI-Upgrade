## Problem

**How do you tell one object from two objects that read the same?**

```text
Input           Output
4               SAME
share G12       EQUAL
copy G12        SAME
pool G12 G12    CASE
typed G12 g12
```

The shared pass is one object, the copy is another object with equal text, the pooled pair is one object again, and the last pair differs only in case.

## Understand The Problem

- `SAME` is about the object, the other three words are about the text.
- The order of the checks matters, because one object is also equal to itself.

> **Note:** a text read while the program runs is not taken from the pool by itself.

## Coming Up With The Solution

### Example 1: one code, three ways

Take the code `R5`. With `copy`, `a == b` is false because `new` made a second object, and `equals` is true, so the word is `EQUAL`. With `share`, `==` is true at once. With `typed R5 r5`, both first checks fail and `equalsIgnoreCase` succeeds.

**Why this example?** the same letters give different words only because of how the objects were made.

### Brute force

Ask `==` first, then compare the two texts character by character, first exactly and then with every letter made small. It works, but the two loops only repeat what two library methods already do.

### Optimal

A String variable holds a reference. `==` compares references, so it is true only for one object. `equals` compares length and characters. String literals and results of `intern()` live in the String pool, where each text appears once, so equal pooled texts are the same object. Strings made by `new`, or read from input, are separate objects. Test `==`, then `equals`, then `equalsIgnoreCase`.

## Writing The Solution

Read the input, call `compare`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(1).

Common mistake: using `==` to compare names or passwords; it seems to work with literals in a small test and fails with input.

**Compare text with `equals`; `==` only tells you whether it is the same object.**
