## Problem

**Repair an attention loop with a ring of `W` places that goes wrong as soon as the ring is full.**

```text
Input       Output
1           10.000000
4 1 1 1 2   12.689414
1           22.689414
2           32.689414
3
4
0
0
10
0 1
```

The memory has two places. Word 2 goes into place 0 again, and the broken program then looks at that place only: it prints 30 and not 22.689414.

## Understand The Problem

- With `W` = 1 every word sees only itself.
- `fade` goes with the steps in time, not with the place.
- Up to word `W - 1` place and time are the same, so the first outputs were right.

> **Note:** To find such a fault, run the slow program that keeps everything beside this one and print the first word where they differ. It is number `W`, and that points at the lap.

## Coming Up With The Solution

### Example 1: a ring of three places at word 4

The places hold words 3, 4 and 2. The broken program looks at places 0 and 1 only and never sees word 2. With all three, the steps back are 1, 0 and 2. The list 2, 1, 0 would call word 3 the oldest.

**Why this example?** Word 4 is in the middle of a lap, where both faults show.

### Brute force

Keep the keys and values of the whole day and cut out the last `W`. It is right, but the memory grows all day.

### Optimal

At word `t` the ring holds `min(t + 1, W)` words. The word in place `p` was written `(t - p) mod W` steps ago, and that number chooses its fade. The order inside the sums does not matter, so nothing needs to be moved.

## Writing The Solution

Read the input, call `write_live`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * W * (m + r)) and the extra space is O(W * (m + r)).

Common mistake: Repairing one fault, seeing that the outputs are still wrong, and taking the repair back.

**In a ring the place tells you where a word is, never when it came.**
