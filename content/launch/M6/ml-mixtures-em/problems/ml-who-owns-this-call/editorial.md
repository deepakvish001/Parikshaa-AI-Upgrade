## Problem

**Split every call between the kinds of birds by their weighted densities, and add up the logs of the summed densities.**

```text
Input       Output
1           -2.904096
2 1 2       0.500000 0.500000
1.00        0.880797 0.119203
0.00
0.50 0.50
0.00
2.00
1.00
1.00
```

The first call is as far from one bird as from the other, so its shares are equal; the second sits on the first bird, which gets 0.880797 of it.

## Understand The Problem

- The shares of one call add up to 1.
- A bird with weight 0 has log weight minus infinity, and `exp` of that is a clean 0.
- The score is a sum over calls of a log of a sum over birds; the two sums do not swap.

> **Note:** The factor in front of the bell curve matters. A narrow curve is tall near its centre, a wide one is low but reaches far.

## Coming Up With The Solution

### Example 1: a call no bird fits

Suppose the logs of one row are -1000, -1001 and -1003. Take -1000 away: 0, -1 and -3. After `exp` they are 1, 0.367879 and 0.049787, with sum 1.417666. The shares are 0.705385, 0.259496 and 0.035119, and the log of the row's sum is -1000 + 0.349013.

**Why this example?** Straight `exp` of these logs gives three zeros, so the walk shows the case that breaks the short program.

### Brute force

Loop over calls, birds and numbers, then compare every bird with every other. It is right but slow: with 5000 calls, 8 birds and 8 numbers that is over half a million small steps in plain Python.

### Optimal

Put the log densities in one table of `n` rows and `k` columns by broadcasting. Take each row's largest entry away, so the largest becomes 0 and `exp` can no longer make the whole row vanish. Divide by the row's sum for the shares. The score adds the log of that sum and the entry taken away.

## Writing The Solution

Read the input, call `share_calls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n k d) and the extra space is O(n k d).

Common mistake: Adding a tiny number to the denominator. The nan goes away, but the shares of a far call become 0 for all birds, which is still wrong.

**Compare in logs, and use exp only on differences.**
