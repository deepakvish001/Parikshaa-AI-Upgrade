## Problem

**How do you switch on, switch off and flip a whole range of bits quickly?**

```text
Input   Output
8 4     1
S 1 5   2
T 3 6
? 6
C 0 1
```

Bulbs 1 to 5 go on. The flip of 3 to 6 turns off 3, 4 and 5 and turns on 6. Then bulbs 0 and 1 are cleared, so only 2 and 6 stay on and the last line is 2.

## Understand The Problem

- A range can lie inside one word, so the first word and the last word may be the same word.
- Bits outside the range must not change.

> **Note:** shifting a 32-bit value by 32 is undefined, so build each mask with shifts of 0 to 31 only.

## Coming Up With The Solution

### Example 1: a range over two words

Take the range 28 to 35. Word 0 holds bulbs 28 to 31: shift all ones left by 28. Word 1 holds bulbs 32 to 35, its bits 0 to 3: shift all ones right by 31 minus 3, which is 28. Each word now gets one OR, AND-NOT or XOR, so eight bulbs change in two steps.

**Why this example?** the two partial words are the only places where the mask is not all ones.

### Brute force

Loop from `l` to `r` and change one bit each time. It is correct, but with 60000 commands over 64000 bulbs that is nearly four thousand million steps.

### Optimal

Find the first word `l / 32` and the last word `r / 32`. For every word between them start with a mask of all ones. In the first word cut off the low bits, in the last word cut off the high bits, and when both are the same word do both cuts. Then apply the command to the word. A command now costs at most about 2000 steps.

## Writing The Solution

Read the input, call `apply`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n / 32) and the extra space is O(n / 32).

Common mistake: writing the last mask as `(1u << (r % 32)) - 1`, which leaves out bulb `r` itself.

**A mask lets one instruction do the work of thirty two.**
