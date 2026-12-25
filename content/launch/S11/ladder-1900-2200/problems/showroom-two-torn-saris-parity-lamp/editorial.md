## Problem

**Find two torn saris with questions that only tell whether a list holds exactly one of them.**

```text
Input     Output
32 6 23   6 23
```

The positions (number minus 1) of saris 6 and 23 are 5 and 22. The bit questions give their XOR, 19. Its top bit is 4, and only position 5 has 0 there, so the next questions read 5.

## Understand The Problem

- `ask` answers the parity of torn saris in your list.
- Positions are sari numbers minus 1, so they fit in `B` bits.
- The limit `2·B − 1` is about twice the logarithm of `n`.

> **Note:** If both torn saris are in one list, the lamp stays off, just as when none is in it. That is why plain halving gets lost.

## Coming Up With The Solution

### Example 1: a rack of eight

Take 8 saris with torn ones 3 and 7, positions 2 and 6. Asking bit 0 gives 0, bit 1 gives 0 (both have it) and bit 2 gives 1. So the XOR is 4. Among positions with bit 2 equal to 0, ask bit 0 (answer 0) and bit 1 (answer 1). One position is 2, the other is 2 XOR 4, which is 6.

**Why this example?** Both torn saris share bit 1, so that question looks empty. The XOR shows that they differ only in bit 2.

### Brute force

Check the saris one at a time. That needs up to n questions, far more than the limit.

### Optimal

The answer to the set "positions with bit j set" is bit j of the XOR of the two positions, so `B` calls give the XOR. It is not zero. Take its highest bit h. Exactly one torn position has 0 at bit h. Inside that class there is only one torn sari, so each question "bit h is 0 and bit j is 1" reads bit j of it, for every j other than h. That is `B − 1` calls. The other position is this one XOR the first result.

## Writing The Solution

Read the input, call `findTorn`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:showroom-two-torn-saris-parity-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: asking all `B` bits again in the second round. Bit h is already known to be 0, and asking it breaks the limit.

**With two hidden items, first learn how they differ, then use one differing bit to separate them.**
