## Problem

**How can a function return a total and also say that there is no total at all?**

```text
Input               Output
3 3                 total 40
soap 30             total 0
pen 10              no bill
coupon -40
2 soap pen
3 soap pen coupon
2 pen milk
```

The first basket costs 40. In the second the coupon brings the sum to exactly 0, still a bill. The third has `milk`, which has no price.

## Understand The Problem

- `0` and negative totals are normal answers.
- One unknown name spoils the whole basket, wherever it stands.

> **Note:** an empty basket has no unknown name, so its bill is 0.

## Coming Up With The Solution

### Example 1: coupons and a stranger

Let `tea` cost 8 and `gift` cost -8. The basket `tea gift` gives 0, printed as `total 0`. The basket `tea gift jam` finds `jam` missing at the third step and returns nothing, although the first two summed well.

**Why this example?** it separates a zero sum from no sum.

### Brute force

For each name run through the whole price list. With 20000 names and 1000 items this is twenty million string checks, correct but wasteful.

### Optimal

A magic value such as -1 cannot work here, because -1 is a possible total. `std::optional<int>` carries a number or nothing. Look every name up with `find`, which never adds to the map. When it is missing, `return nullopt` at once. Otherwise add the price, and `return sum` at the end; the number turns into a filled `optional` by itself.

## Writing The Solution

Read the input, call `billTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total k * log n) and the extra space is O(1).

Common mistake: testing the value instead of the box: a filled `optional` holding 0 is still filled, and `if (total)` asks only whether it is filled.

**When "no answer" is possible, put it in the type and not in a special number.**
