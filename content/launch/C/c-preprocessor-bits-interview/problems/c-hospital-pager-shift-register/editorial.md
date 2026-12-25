## Problem

**What does the pager program print when runs of equal bytes are far too long to play one by one?**

```text
Input   Output
2       01010100 1
1 3     02020201 2
2 3
```

Three bytes 1 leave `00010101`, printed low byte first as `01010100`. At count 3 the high byte is 0 and the low byte is odd, so the test is `0 ^ 1`, which is nonzero.

## Understand The Problem

- `reg << 8` in a `uint32_t` drops the oldest byte.
- The condition is `HIGH ^ (LOW & 1)`, not the lowest bit of the xor.

> **Note:** `count` is a static local, so it keeps running from one input line to the next.

## Coming Up With The Solution

### Example 1: a long run

Feed byte 6 ten times to a fresh pager. After four bytes the register is 06060606 and stays so. The test is then 6 xor 0, which is nonzero. Counts 6 and 9 lie after the fourth call, so the closed part adds 2.

**Why this example?** it separates the few changing calls from the many identical ones.

### Brute force

Call `receive` for every byte. With runs of a thousand million bytes this never finishes.

### Optimal

For one run play at most four calls exactly, which fills the register with `b`. For the remaining calls the register and therefore the condition stay the same. If the condition holds, the alarms added are the multiples of 3 in `(count, count + rest]`, which is `(count + rest) / 3 - count / 3`. Then add `rest` to `count`.

## Writing The Solution

Read the input, call `receive_run`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t) and the extra space is O(1).

Common mistake: bracketing `MIX` in your head, or dividing the length of the run by 3 without looking at where `count` stands.

**Find the part that stops changing, and count it instead of running it.**
