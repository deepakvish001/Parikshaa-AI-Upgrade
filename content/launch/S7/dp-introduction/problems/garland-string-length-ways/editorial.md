## Problem

**Count the ordered lists of sizes from lo to hi that add up to n.**

```text
Input   Output
7 2 4   5
```

With sizes 2, 3 and 4, seven flowers can be made in 5 orders, such as 3+4 and 4+3.

## Understand The Problem

- The order of the strings matters.
- Every size in the range is available without limit.
- The answer is 0 when the sizes cannot make n.

> **Note:** The range can be huge, so trying every size for every length is too slow.

## Coming Up With The Solution

### Example 1: sizes 1 to 3, five flowers

The counts for 0 to 4 are 1, 1, 2, 4 and 7. For 5 the block is 2, 4 and 7, which gives 13. To move on, add the next value and drop the oldest one.

**Why this example?** The walk shows that two neighbouring blocks differ in only two numbers.

### Brute force

Try each size for the next string and recurse. The number of lists doubles with almost every flower, so it cannot finish.

### Optimal

The last string has size s, so `ways[i]` is the sum of `ways[i - s]` for all allowed s. These are neighbouring cells. Keep their sum in one variable. When i grows by one, `ways[i - lo]` enters and `ways[i - hi - 1]` leaves. Each length then costs constant time.

## Writing The Solution

Read the input, call `garlandWays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:garland-string-length-ways-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: subtracting under a modulus without adding the modulus back.

**When a table cell is a sum of a block, keep the block sum running.**
