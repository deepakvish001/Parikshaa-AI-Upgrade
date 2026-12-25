## Problem

**Which way of writing `bagFor` lets the program call it above the place where it stands?**

```text
Input    Output
3        NORTH 1
110001   WEST 1
400050   NORTH 2
110002
```

PIN texts 110001, 400050 and 110002 start with 1, 4 and 1, so they go to NORTH, WEST and NORTH, and the counts are 1, 1 and 2.

## Understand The Problem

- A good PIN is six digits, the first one not `0`; anything else is returned.
- The call happens before the program has run the lines where your code is.

> **Note:** the program's first line is `main()`, so nothing below it has been executed yet.

## Coming Up With The Solution

### Example 1: an early call

Think of the engine reading the whole file before running it. It finds `function bagFor` and makes the complete function at once. Then line one runs `main()`, which reads the PIN `30x001` and calls `bagFor`. The function exists, builds its own list of bags, sees the letter and answers `RETURN`.

**Why this example?** everything the function used was either inside it or already made.

### Brute force

A declaration with nine `if` lines works. It is long, and one wrong digit in one line is easy to miss.

### Optimal

Write `function bagFor(pin)`. Such a declaration is hoisted together with its body. Put the list of bags inside, so it is created during the call. Test the whole text with `/^[1-9][0-9]{5}$/`, then use the first digit as an index into the list.

## Writing The Solution

Read the input, call `bagFor`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per letter and the extra space is O(1).

Common mistake: writing `const bagFor = ...`, which throws a ReferenceError here, or `var bagFor = function`, where the name is still `undefined`; and keeping the list in a variable outside the function, which has no value yet.

**Hoisting gives you early functions, not early values.**
