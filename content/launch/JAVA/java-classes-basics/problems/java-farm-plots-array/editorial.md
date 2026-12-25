## Problem

**How do you keep a row of crops in an array when some places are empty?**

```text
Input     Output
3 4       2
1 1 2 5   0
2 1 9     1
4         -1 5
3 2 3     -1 -1 5
```

The first sow makes two crops. Watering plot 1 by 9 leaves 0, not a negative number, so the harvest takes it. The swap moves the crop of plot 2 to plot 3.

## Understand The Problem

- A new array of objects holds only `null`.
- A plot with a crop is never sown again until harvest.
- `-1` is printed for an empty plot.

> **Note:** every plot needs its own `Crop` object.

## Coming Up With The Solution

### Example 1: one object or three

Sow three plots with 6 days each. With `new` inside the loop there are three crops, and watering the middle one by 2 gives 6, 4, 6. If one crop is made before the loop and stored three times, the same watering shows 4, 4, 4, because all three places name one object.

**Why this example?** the difference appears only after one of them is changed.

### Brute force

Keep an array of numbers with -1 for empty. It gives the right output, but the meaning of -1 must be checked everywhere, and nothing stops a number from going below zero.

### Optimal

Make `Crop[] plots` of size `n + 1`. `sow` loops over `l..r` and creates a crop for each `null`. `water` checks for `null`, then lets the crop lower its own days with `Math.max`. `swap` exchanges two references, which works for `null` too. `harvest` sets ready places to `null`.

## Writing The Solution

Make one `Farm`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(n).

Common mistake: creating the crop once before the loop and storing that one reference in every plot.

**An array of objects is an array of references; you must make each object yourself.**
