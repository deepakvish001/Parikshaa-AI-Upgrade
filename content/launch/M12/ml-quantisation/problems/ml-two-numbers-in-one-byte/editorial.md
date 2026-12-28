## Problem

**Pack signed 4-bit weights two to a byte, read them back with their signs, and take an exact scaled dot product from the packed bytes.**

```text
Input       Output
1           213 114
4 0.5000    5 -3 2 7
5 -3 2 7    23.500000
10 4 -6 3
```

The pair 5 and -3 has the halves 5 and 13, so the byte is 13 times 16 + 5 = 213; reading 213 back gives 5, and 13 - 16 = -3.

## Understand The Problem

- The first weight of a pair is in the low half, the second in the high half.
- Halves from 8 to 15 stand for the numbers from -8 to -1.
- The padding of an odd list is never part of the answer; that is why `unpack4` gets `n`.

> **Note:** This halves the memory of 8-bit weights. A model with 7 billion weights fits in about 3.5 GB plus its scales.

## Coming Up With The Solution

### Example 1: three weights

Weights -2, 1 and 4. The halves are 14, 1 and 4. The first byte is 1 times 16 + 14 = 30, the second is 0 times 16 + 4 = 4. Back: 30 gives 14 and 1, so -2 and 1; 4 gives 4 and the padding 0, which is dropped.

**Why this example?** It has a negative first weight and an odd length, the two places where packing goes wrong.

### Brute force

Turn each weight into a text of four bits, glue texts together and look them up again. It is easy to trust and does far more work for each weight.

### Optimal

`q & 15` keeps the last 4 bits, and for a negative number that is the same as adding 16. Take every second value with slices, shift it by 4 and join with `|`. To unpack, `data & 15` and `data >> 4` give the halves; take 16 off those above 7. Turn both sides to `int64` before the product.

## Writing The Solution

Read the input, call `pack4`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Forgetting the mask. In 8 bits -1 is all ones, so it would overwrite the high half too.

**Four bits carry no sign of their own; you give it back when you read them.**
