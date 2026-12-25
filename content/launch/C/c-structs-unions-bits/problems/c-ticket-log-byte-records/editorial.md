## Problem

**How do you turn a fixed byte layout into structs and back, whatever the compiler does with the struct?**

```text
Input                      Output
1                          tight
4100000102002b47000001f4   1 500
1                          A G 258 43 -100 4100000102002b47ffffff9c
1 -600
```

Bytes 1 to 4 are `00000102`, which is 258, and bytes 5 to 6 are `002b`, which is 43. The fare `000001f4` is 500; 500 minus 600 is -100, and -100 in four bytes is `ffffff9c`.

## Understand The Problem

- The order of bytes in the log is fixed by the table, not by the struct.
- The order of members is free for you and only changes how much space the struct takes.

> **Note:** the fare is signed, so a first byte of `80` or more means a negative fare.

## Coming Up With The Solution

### Example 1: one number across two bytes

Take the seat bytes `01` and `02`. The first is the big one, so the seat is 1 times 256 plus 2, that is 258. Writing back, `seat >> 8` gives 1 and the low byte gives 2.

**Why this example?** swapping the two would give 513, which a small test catches.

### Brute force

Cut 24 characters with `strncpy` and convert each field with `strtoul`. It is clear and fast enough when it works on the short piece. Calling `sscanf` directly on the long log looks similar but walks the whole remaining log at every call.

### Optimal

Members sorted from large to small leave no gaps on the usual machines: 4, 4, 2, 1, 1. Each pair of hex digits becomes a byte from its two values. Numbers are joined with shifts, so the machine's own byte order does not matter. For a negative fare, the unsigned value is changed back without an overflow. Decoding touches each character once.

## Writing The Solution

Read the input, call `decodeLog`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k + q) and the extra space is O(k).

Common mistake: copying the struct with `memcpy` into the log, or calling a string function that reads to the end inside a loop over the log.

**A file has its own layout; build it byte by byte and keep the struct only for your program.**
