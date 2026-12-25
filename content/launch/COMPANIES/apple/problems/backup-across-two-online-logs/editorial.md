## Problem

**Find the first minute at which enough copying has happened while both devices are online.**

```text
Input     Output
2 3 2 7   23
0 10
12 30
3 8
9 17
20 26
```

The shared stretches are 3 to 8, 9 to 10, 12 to 17 and 20 to 26. With 2 setup minutes each, the first copies 3 minutes, the second nothing and the third 3 minutes. One minute is left, and the fourth stretch starts copying at minute 22, so the copy is complete at minute 23.

## Understand The Problem

- A window `s e` lasts `e - s` minutes.
- Every shared stretch pays `setup` again.
- Copied minutes are never lost.

> **Note:** One device's windows never touch each other, so each overlap of two windows is a whole shared stretch.

## Coming Up With The Solution

### Example 1: one wide window and two short ones

The laptop is online from 0 to 50. The phone is online 4 to 9 and 20 to 40, setup is 3 and need is 10. The first stretch copies 2 minutes. The second starts copying at 23 and has 8 left to do, so it ends at 31.

**Why this example?** The laptop's single window meets both phone windows, so only the pointer on the phone moves.

### Brute force

Intersect every laptop window with every phone window and add the overlaps in time order. With 20000 windows each that is 400 million pairs, too slow.

### Optimal

Keep a pointer in each log. The current pair overlaps from the later start to the earlier end. Its useful length is that overlap minus `setup`. If the useful length covers what is left, the answer is the start plus `setup` plus what is left. Otherwise subtract it only when positive, and move the pointer of the window that ends first, because it cannot overlap anything later.

## Writing The Solution

Read the input, call `finishMinute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:backup-across-two-online-logs-run]]

The time complexity is O(n + m) and the extra space is O(1) besides the input.

Common mistake: subtracting a negative useful length, which makes the remaining work grow after a short stretch.

**With two sorted window lists, drop whichever window ends first.**
