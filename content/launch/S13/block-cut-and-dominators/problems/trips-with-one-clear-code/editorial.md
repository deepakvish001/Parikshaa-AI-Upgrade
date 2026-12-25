## Problem

**Count the pairs of crossings for which every trip gives the same code, and add up these codes.**

```text
Input   Output
6 7     6 48
1 2 5
2 3 3
1 3 6
3 4 9
4 5 1
5 6 2
6 4 4
```

The ring 1, 2, 3 has XOR 0, so both ways round agree. The ring 4, 5, 6 has XOR 7, so its two ways never agree. The pairs inside 1, 2, 3, 4 are clear and their codes add up to 48.

## Understand The Problem

- A trip repeats no crossing, but it may be long and take detours.
- One pair with two different codes is not clear, whatever the other trips give.
- The sum can pass 32 bits.

> **Note:** A block is a largest part that stays joined when any one crossing closes. A single road can be a block too.

## Coming Up With The Solution

### Example 1: a good ring next to a bad ring

Take the roads 1-2, 2-3, 3-1 with numbers 1, 1, 1 and 3-4 with number 4. The ring has XOR 1, so 1, 2 and 3 are not clear with each other. From 4 every trip to 1 or 2 must cross the ring. Only the pair 3, 4 is clear, so the answer is 1 4.

**Why this example?** Crossing 3 touches a bad ring and still has a clear pair, because the trip to 4 does not enter the ring.

### Brute force

Walk all trips from every crossing. Their number grows exponentially, already hopeless for 40 crossings.

### Optimal

Take a block with a ring of non-zero XOR and any two of its crossings. Two trips without a common crossing lead from them to the ring. Going round one side or the other gives two codes, so no pair that passes this block is clear. Give each crossing the code of its walk from 1. A road that does not fit, `code[a] ^ code[b] ^ c ≠ 0`, spoils its block. Remove the spoilt blocks. In each group that is still joined, the code of a pair is `code[x] ^ code[y]`, so count ones and zeros for each bit.

## Writing The Solution

Read the input, call `clearTrips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:trips-with-one-clear-code-run]]

The time complexity is O(n · B + m), B = 20 is the number of bits and the extra space is O(n + m).

Common mistake: spoiling only the crossings on the bad ring. A crossing next to it in the same block can reach the ring in two ways.

**One bad cycle spoils its whole block, and nothing outside it.**
