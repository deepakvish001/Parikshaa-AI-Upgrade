## Problem

**Choose a dial number x so that the k-th smallest a_i XOR x is as small as possible.**

```text
Input           Output
5 3             2 12
12 7 14 10 13
```

With x = 12 the three smallest values are 0, 1 and 2, so a limit of 2 is enough for three lanterns.

## Understand The Problem

- One number x is applied to all codes.
- The limit L is the k-th smallest of the new values.
- Among dials with the same L the smallest is printed.

> **Note:** The best dial need not be one of the codes, and the bigger group is not always the right one.

## Coming Up With The Solution

### Example 1: two groups with one needed from each

Take codes 1, 2, 9 and k = 3, so all three are needed. At bit 3 neither side holds 3, so the limit is at least 8. With dial bit 0 the block 1, 2 is first and code 9 is still needed; the dial copies its low bits 001, so the rest costs 0 and the limit is 8 with x = 1. With dial bit 1 the code 9 is first and both 1 and 2 are needed; they cannot both become 0, so this way is worse. The answer is 8 and 1.

**Why this example?** When neither side holds k, the first side is taken whole, and only the second side decides the rest.

### Brute force

Try every x, sort the values and read the k-th. With 30-bit codes that is a billion dials.

### Optimal

Sort the codes, so codes with the same higher bits form one block. At bit b the block splits into codes with 0 and with 1. The dial bit decides which part gets a 0 and comes first. If that part has at least k codes, the limit has a 0 here and we continue inside it. If neither part has k, the limit has a 1 whatever we choose; the first part is taken whole and we continue inside the other with k reduced. Each block is asked at most once for each way it can be used, so the work stays near 30n.

## Writing The Solution

Read the input, call `softDial`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lantern-dial-k-soft-lights-run]]

The time complexity is O(30 · n) and the extra space is O(n).

Common mistake: always walking into the bigger part.

**The dial bit only decides which half goes first; recurse into the half that decides the answer.**
