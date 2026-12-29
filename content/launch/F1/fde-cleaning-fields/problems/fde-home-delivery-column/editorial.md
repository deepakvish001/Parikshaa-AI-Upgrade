## Problem

**Turn one untidy cell into yes, no, or "ask the shop".**

```text
Input                                           Output
2                                               {"wants": [true, false, true, true, false]}
{"cells": ["yes", "No", " HAAN ", 1, "nahi"]}   {"wants": [true, true, false, false]}
{"cells": ["Y", true, "n", "nahin"]}
```

The five cells of the first sheet say yes, no, yes, yes and no, once capitals and outer spaces are gone.

## Understand The Problem

- A cell may be text, a number, a real `true` or `false`, or `null`.
- `0` and `false` are clear answers. An empty cell is no answer at all.

> **Note:** Keep the list of spellings in one place. The twelfth shop will bring a new one.

## Coming Up With The Solution

### Example 1: a shop that writes `0`, `H` and nothing at all

The number `0` becomes the text `0`, which is a no. `H` becomes `h`, which is in neither list, so it is asked about. The empty cell becomes empty text and is asked about too.

**Why this example?** It holds the two cells that Python treats alike in an `if`, although they mean different things here.

### Brute force

Write one branch for each kind of cell: true and false, numbers, text. It is right, but every new spelling must find its branch.

### Optimal

Bring all kinds to one form with `str`, `strip` and `lower`. Real `True` becomes `true`, `1` becomes `1`, and `None` becomes `none`, which is in neither set. Two sets then give the answer in one look each.

## Writing The Solution

Read the input, call `wants_delivery`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per sheet and the extra space is O(1).

Common mistake: Writing `if not cell: return None`. The number `0` is falsy in Python, so all the clear no answers of one shop are lost.

**A flag from a customer has three values, and the third one is a question to them.**
