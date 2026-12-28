## Problem

**For every mark, find how far it is from the fit of all the other marks, without making those fits.**

```text
Input   Output
1       -3.000000
3 1     -1.500000
1 1     4.500000
1 2
1 6
```

The mean of 1, 2, 6 is 3, so the plain misses are -2, -1, 3. Every mark has a third of the say, and dividing by 2/3 gives -3, -1.5, 4.5.

## Understand The Problem

- The share `h` of a mark lies between 0 and 1.
- All shares add up to `n`, the number of weights.
- A mark far from the others has a large share and hides its own miss.

> **Note:** This is why a plain miss is a bad alarm: the strangest mark can pull the fit so close that its miss looks small.

## Coming Up With The Solution

### Example 1: a line through three marks

The marks are at 0, 1, 2 with heights 0, 0, 3. The line is -0.5 + 1.5x, and the misses are 0.5, -1, 0.5. The shares are 5/6, 1/3, 5/6. Dividing by 1/6, 2/3, 1/6 gives 3, -1.5, 3.

**Why this example?** The end marks have the smaller misses and the larger left-out errors.

### Brute force

Fit again without each mark. For 15000 marks that is 15000 fits over 15000 rows each, far too slow.

### Optimal

Move the height of mark i to the left-out guess g. The left-out weights then fit all marks best, so the guess there is g. Heights act on guesses in a straight way, so with the real height the guess is g + h(y - g). The plain miss is therefore (1 - h)(y - g). Take Q from one QR: the shares are the row sums of Q squared, and the guesses are Q times (Q turned over times y).

## Writing The Solution

Read the input, call `left_out_errors`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m · n^2) and the extra space is O(m · n).

Common mistake: Building the whole m by m table only to read its diagonal.

**One fit knows how much each mark helped itself; take that help back.**
