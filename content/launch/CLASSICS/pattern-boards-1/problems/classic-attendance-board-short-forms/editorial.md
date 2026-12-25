## Problem

**List every way to shorten a word by replacing separate stretches of letters with their lengths.**

```text
Input   Output
ab      ab
        a1
        1b
        2
```

For ab each of the two letters is kept or hidden. Hiding both gives one stretch of length 2, never the two numbers 1 and 1.

## Understand The Problem

- A number stands for a whole hidden stretch.
- Two numbers never stand next to each other.
- A word of length n has exactly 2 to the power n forms.

> **Note:** A number can have two digits, for example 12 when twelve letters are hidden together.

## Coming Up With The Solution

### Example 1: three letters

Take dog. Keep d and o: then g is kept or hidden, giving dog and do1. Keep d, hide o: d1g and d2. Hiding d first gives 1og, 1o1, 2g and 3.

**Why this example?** It shows both a form with two numbers and a form where the hidden stretch runs to the end of the word.

### Brute force

Try every set of hidden positions, build the form for each set and sort them. It is fine for 15 letters but does the grouping work again for every set.

### Optimal

Walk through the letters and choose keep or hide. Remember only `run`, the length of the stretch being hidden. Write it just before a kept letter, or at the end of the word. Each set of choices gives a different form, so nothing needs to be removed. Trying keep first gives the required order.

## Writing The Solution

Read the input, call `shortForms`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-attendance-board-short-run]]

The time complexity is O(2^n · n) and the extra space is O(n) besides the answer.

Common mistake: forgetting to write `run` at the end, so forms like `a1` come out as `a`.

**Delay writing the number until the stretch really ends.**
