## Problem

**What is the sum of `k` consecutive four-byte records, read in a chosen byte order?**

```text
Input      Output
4 2        16909060
01020304   67305985
B 0 1
L 0 1
```

The tape holds the bytes 1, 2, 3, 4. Order B makes the first byte the highest, giving 16909060. Order L makes it the lowest, giving 67305985.

## Understand The Problem

- A record may start at any byte, not only at multiples of 4.
- Records of one question do not overlap: the next one starts 4 bytes later.

> **Note:** a `uint32_t` pointer cast on the tape would follow the machine's order and can also be misaligned.

## Coming Up With The Solution

### Example 1: reading one record

Take the bytes 0A 00 00 01. In order B the value is 10 times 2 to the 24th, plus 1. In order L the last byte goes on top: 1 times 2 to the 24th, plus 10, which is 16777226. Each byte is first changed to `uint32_t` and then shifted, so a high bit never lands in the sign of an `int`.

**Why this example?** the same code gives the same number on every computer.

### Brute force

For each question add the `k` records one at a time. With 40000 questions of up to 30000 records that is over a thousand million additions.

### Optimal

Make one table for order B and one for order L. Entry `i` is the record at `i` plus entry `i - 4`, so it holds the sum of all records with the same remainder up to `i`. A question is the entry at its last record minus the entry just before its first. Use 64-bit sums.

## Writing The Solution

Read the input, call `word_at`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: shifting a plain `unsigned char` by 24, or reading the tape through an integer pointer and trusting the machine's order.

**Shifts speak about values, never about how memory is laid out.**
