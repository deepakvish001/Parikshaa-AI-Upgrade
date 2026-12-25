## Problem

**Fill at most `L` decimetres with bags, any number of each design, for the most money.**

```text
Input   Output
4 10    130
4 50
3 40
6 70
9 100
```

Bags of 3, 3 and 4 decimetres use all the cloth and earn 130. Taking the 9 decimetre bag earns only 100.

## Understand The Problem

- A design can be used any number of times.
- Cloth may be left over.
- If no design fits, print 0.

> **Note:** The number of copies is not limited, so there is no list of items to take or skip once; what matters is only how much cloth is left.

## Coming Up With The Solution

### Example 1: two designs and 8 decimetres

Take designs (3 dm, 5) and (5 dm, 9). With the first design alone, lengths 3 to 5 hold 5 and lengths 6 to 8 hold 10. Now add the second: length 5 becomes 9, and length 8 becomes `best[3] + 9` = 14.

**Why this example?** The best answer mixes the two designs, which shows that repeating one design is not enough.

### Brute force

Try every design as the next bag and recurse on the cloth that is left. The number of bag lists grows exponentially with `L`.

### Optimal

Let `best[x]` be the most money from `x` decimetres. For each design of need `w` and pay `p`, walk `x` from `w` up to `L` and set `best[x]` to the larger of `best[x]` and `best[x - w] + p`. Going upwards, `best[x - w]` may already contain this design, and that is exactly what allows copies.

## Writing The Solution

Read the input, call `bestEarning`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tailor-bags-from-cloth-run]]

The time complexity is O(n · L) and the extra space is O(L).

Common mistake: copying the loop of the one-copy problem and running `x` downwards. Each design is then used only once.

**Upward loop means copies are allowed; downward loop means one copy.**
