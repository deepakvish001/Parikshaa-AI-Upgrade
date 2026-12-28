## Problem

**Repair a function that should bring the colour axis to the second place but mixes the colours.**

```text
Input                 Output
1                     1 3 2 2
1 2 2 3               200 210
200 90 10 210 95 20   220 230
220 80 30 230 85 40   90 95
                      80 85
                      10 20
                      30 40
```

The red numbers 200, 210, 220, 230 stand 3 places apart in the input. The broken program puts 200, 90, 10, 210 in plane 0, simply the first four numbers.

## Understand The Problem

- The numbers of one pixel stand side by side.
- A plane collects one colour from all pixels.
- A right shape does not prove right places.

> **Note:** With one colour there is nothing to mix, so tests with grey photos hide this bug.

## Coming Up With The Solution

### Example 1: one row of two pixels

The pixels are (1, 2, 3) and (4, 5, 6). The line in memory is 1 2 3 4 5 6. Cutting it into three planes of two gives (1, 2), (3, 4), (5, 6). The wanted planes are (1, 4), (2, 5), (3, 6).

**Why this example?** Six numbers are enough to see that only the first and the last number land rightly by luck.

### Brute force

Use four loops and copy each number to its new place. This is right and easy to trust, but a loop over every number is slow in Python.

### Optimal

Name for each new place the old axis that belongs there: photos were axis 0, colours 3, rows 1, columns 2. Transpose with the order `(0, 3, 1, 2)`. Rows and columns keep their order, so the photo does not lie on its side.

## Writing The Solution

Read the input, call `colours_first`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(b · h · w · c) and the extra space is O(b · h · w · c).

Common mistake: Swapping only axes 1 and 3. Every plane then has one colour, but its shape is `(w, h)` and the photo is turned.

**To cut again use reshape; to move an axis use transpose.**
