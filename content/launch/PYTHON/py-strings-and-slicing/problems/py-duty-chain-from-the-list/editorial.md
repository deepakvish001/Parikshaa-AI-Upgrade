## Problem

**How do you turn a messy line of names into one neat chain with arrows?**

```text
Input               Output
ravi  meena kabir   ravi > meena > kabir
```

The line `ravi  meena kabir` has three names. The double space is only one gap, so the chain has two arrows: `ravi > meena > kabir`.

## Understand The Problem

- Spaces may come in any number, before, between and after names.
- The arrow goes only between two names, never at an end.

> **Note:** one name gives no arrow at all.

## Coming Up With The Solution

### Example 1: a line with wide gaps

Take the line with `sam`, four spaces, `ira`, one space, `jo`. Cutting at every single space would give `sam`, three empty pieces, `ira` and `jo`, and the joined text would have arrows with nothing between them. `split()` with no argument gives just `sam`, `ira`, `jo`. Joining them gives `sam > ira > jo`.

**Why this example?** it shows why the empty pieces must never appear.

### Brute force

Go through the characters, build a name while you see letters, and save the name when a space comes if the name is not empty. Then add the names one by one with the arrow. It is correct but long.

### Optimal

`line.split()` with no argument cuts the line at runs of spaces and also ignores spaces at both ends. `" > ".join(names)` puts the arrow text between neighbours only, so a single name is returned as it is. The separator is written first and the list goes inside the brackets. The time grows with the length of the line.

## Writing The Solution

Read the input, call `duty_chain`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: calling `split(" ")`, which keeps empty strings for extra spaces.

**Split into words, then join with exactly the text you want between them.**
