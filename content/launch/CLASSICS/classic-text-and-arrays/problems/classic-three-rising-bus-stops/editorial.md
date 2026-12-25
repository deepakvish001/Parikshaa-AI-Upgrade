## Problem

**Decide whether the list holds three values, in order, that rise strictly.**

```text
Input         Output
6             YES
9 6 2 5 8 1
```

The counts 2, 5 and 8 sit at stops 3, 4 and 5 in this order, so the answer is YES.

## Understand The Problem

- The three stops keep their order in time but may have other stops between them.
- Every step must be a real rise; equal counts do not help.
- A list with fewer than three stops always gives NO.

> **Note:** You do not need to find which three stops they are. You only need to know that they exist, and this lets you forget almost everything.

## Coming Up With The Solution

### Example 1: a new low in the middle

Take the counts 4, 6, 1, 7. First low is 4. Then 6 is above low, so mid is 6. Then 1 becomes the new low, but mid stays 6, because a 4 really stood before that 6. Then 7 is above mid, so the answer is yes, with 4, 6, 7.

**Why this example?** The smallest value changed after the pair was found. Many wrong programs forget the pair here.

### Brute force

Try all choices of three positions and test them. With 100000 stops there are about 10 to the power 14 choices, far too many.

### Optimal

A new number completes a triple exactly when some rising pair before it ends below that number. The best pair is the one with the smallest end, so keep that end as `mid`. To build better pairs later, also keep the smallest number seen as `low`. For each number `x`, answer yes if `x > mid`; else if `x <= low` set `low = x`; else set `mid = x`. An interviewer may ask next for the longest rising sequence, which keeps one such tail for every length and finds its place by binary search.

## Writing The Solution

Read the input, call `risingTriple`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-three-rising-bus-stops-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: using `<` instead of `<=` when updating low. An equal number then becomes mid and pretends to be a rise.

**Remember the smallest end of each length, not the whole sequence.**
