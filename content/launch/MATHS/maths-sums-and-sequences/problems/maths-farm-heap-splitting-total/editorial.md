## Problem

**Add up the minutes `E(m)` for all heap sizes from `l` to `r`, modulo `1000000007`.**

```text
Input   Output
2       27
1 5     5
3 3
```

The minutes for sizes 1 to 5 are 0, 2, 5, 8 and 12, so the first answer is 27. The second is `E(3) = 5`.

## Understand The Problem

- `E(m)` counts the weighing of the heap and of every smaller heap made from it.
- The range can hold `10^15` sizes.
- Only the remainder modulo `1000000007` is printed.

> **Note:** Do not take logarithms with floating point; compare with powers of two in integers.

## Coming Up With The Solution

### Example 1: the sizes four to six

`E(4) = 4*3 - 4 = 8`. For 5 and 6, `L = 3`, so `E(m) = 4m - 8`, giving 12 and 16. The block from 5 to 6 is `4*(5+6)*2/2 - 8*2 = 28`. Together with 8 the sum is 36.

**Why this example?** It shows a range that crosses a power of two, where the formula changes.

### Brute force

Compute every `E(m)` up to `r` from its halves. For `r = 10^15` neither the time nor the memory is possible.

### Optimal

Claim: with `2^(L-1) < m ≤ 2^L`, `E(m) = m(L+1) - 2^L`. It holds for `m = 1`. For larger `m` both halves lie between `2^(L-2)` and `2^(L-1)`, where the formula with `L-1` also gives the right value at the lower end. So `E(m) = m + mL - 2*2^(L-1)`, which is the claim. Now each block of sizes with the same `L` is an arithmetic series. Sum the blocks up to `r`, then subtract the blocks up to `l-1`. Halve the even factor before reducing, and add the modulus before the final remainder.

## Writing The Solution

Read the input, call `totalMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-farm-heap-splitting-tota-run]]

The time complexity is O(log r) per question and the extra space is O(1).

Common mistake: multiplying huge numbers before reducing, or dividing by 2 after the modulus.

**A halving recurrence often has a closed form that is linear between powers of two.**
