## Problem

**How do you make the sale prices as a new array and keep the old ones?**

```text
Input       Output
3 20        80 35 50
100 55 70   100 55 70
```

With `off` equal to 20, the prices 100, 55 and 70 become 80, 35 and 50. The second line shows that the old array did not change.

## Understand The Problem

- The new array has exactly as many items as the old one, in the same order.
- A tag is never below 1.

> **Note:** the program prints `prices` after your function, so writing into it shows.

## Coming Up With The Solution

### Example 1: two cheap items

Take prices 8 and 40 with `off` 10. For 8 the difference is -2, which is below 1, so the tag is 1. For 40 the difference is 30, so the tag is 30. The result is 1 and 30, and the old array still holds 8 and 40.

**Why this example?** it shows both the lowest tag and a normal drop.

### Brute force

A `for` loop that pushes into an empty array does the job in the same time. It is longer, and it is easy to start at the wrong index or to write into the old array by mistake.

### Optimal

`map` calls your function once for every item and puts each returned value at the same position of a new array. So the function only has to say what one price becomes: the larger of `price - off` and 1. The old array is only read.

## Writing The Solution

Read the input, call `newTags`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: using `filter` to skip cheap items, which makes the new array shorter and moves every later price to the wrong tag.

**When every item must become one new item, use `map`.**
