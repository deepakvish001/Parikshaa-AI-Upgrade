## Problem

**Guess the sweetness of whole mangoes from light numbers, having cut only a handful, with a mean error of at most 0.42 of the natural spread.**

```text
Input                                  Output
1                                      16.3776 11.9177 12.8834 13.4047 12.9213
3 1 6 5 5
4.800 4.967 3.420 6.081 5.311 14.014
4.813 5.436 3.055 6.409 5.183 13.287
4.959 6.963 1.913 7.606 4.897 10.790
4.863 5.955 2.667 6.807 5.111 12.408
4.683 3.372 4.592 4.759 5.623 16.453
4.843 5.434 3.055 6.397 5.247 13.255
4.666 3.503 4.501 4.851 5.608
4.889 6.304 2.434 7.068 5.025
4.848 5.688 2.845 6.618 5.186
4.803 5.372 3.071 6.388 5.220
4.851 5.642 2.852 6.560 5.192
```

One simple link between light and sweetness holds for all of these mangoes, and the guesses follow it closely.

## Understand The Problem

- There are more colours than cut mangoes, so an exact fit always exists and proves nothing.
- Many colours move together: together they tell about a few hidden things.
- The error is compared with the spread of the whole mangoes, so 1 means "no better than a fixed number".

> **Note:** The meter's own mistakes alone put R at about 0.2, so 0.42 is a real bar but not a cruel one.

## Coming Up With The Solution

### Example 1: two colours that nearly agree

Two scaled colours are 1.0 and 1.1 for one mango, 1.0 and 0.9 for another, and the sweetness is 2 and 3 above the mean. The exact weights are 7.5 and -5. With a price of 1 on the squared weights they become 1.05 and 0.93, which adds the two colours up as one.

**Why this example?** A tiny difference between two colours was blown up into two huge weights of opposite sign.

### Brute force

Scale the colours and use one fixed price, a tenth of their number. It already clears the bar, because the good range of prices is wide.

### Optimal

Shrinking hurts directions in which the mangoes differ a lot only a little, and nearly switches off those in which they hardly differ, where the noise rules. The weights are a mix of the rows, so an `n` by `n` system is enough. For each price the leave-one-out errors come from the diagonal of one matrix, without fitting again. Take the price with the smallest sum of their squares.

## Writing The Solution

Read the input, call `guess_sweetness`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 · d + 17 · n^3) and the extra space is O(n^2).

Common mistake: Choosing the price by the error on the cut mangoes. That error is smallest with no price at all.

**When rows are few, ask for small weights first and a perfect fit never.**
