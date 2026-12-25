## Problem

**How do you give each reader four kinds of rank from one column of page counts?**

```text
Input        Output
1            2,2,2.0,2 1,1,1.0,1 3,3,3.0,3
3
120 300 90
```

All page counts differ, so no tie rule is used and every certificate repeats the same number in all four fields.

## Understand The Problem

- All four numbers count from the largest page count.
- They differ only when page counts are equal.
- The answer keeps the order of sign up.

> **Note:** `shelf` has no gaps, while `place` jumps after a tie.

## Coming Up With The Solution

### Example 1: three equal readers

Take pages 10, 70, 70, 70. The three with 70 hold positions 1, 2 and 3: place 1, shelf 1, share 2.0, tokens 1, 2, 3 in row order. The reader with 10 is at position 4: place 4, shelf 2, share 4.0, token 4.

**Why this example?** with three equal values every method gives a visibly different result.

### Brute force

Sort the readers by pages from high to low, keeping sign-up order for ties. For each page value note its first and last position and how many different values came before. All four numbers follow from that. It is correct but needs care with each dictionary.

### Optimal

`rank` does this directly. Pass `ascending=False` so that the largest value gets 1. `method="min"` gives the place, `"dense"` the shelf, `"average"` the share and `"first"` the token. The result of `rank` is a float column with the same index, so the four columns line up by row and nothing has to be sorted.

## Writing The Solution

Read the input, call `certificate_numbers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) per case and the extra space is O(n).

Common mistake: forgetting `ascending=False`, or using `min` where a ranking without gaps is wanted.

**Name the tie rule in words first, then pick the `method` that says the same.**
