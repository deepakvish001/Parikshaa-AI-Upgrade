## Problem

**Build the shortest letter strip that shows every stall name, and the first one in dictionary order if tied.**

```text
Input   Output
3       catea
cat
ate
tea
```

`cat` and `ate` share `at`, then `tea` shares `te`, so the strip `catea` holds all three names in 5 letters.

## Understand The Problem

- A name shown inside another name needs no work, so drop it first.
- In a shortest strip, names follow each other with the largest possible overlap.
- With 12 names there are only 4096 sets of names.

> **Note:** Once the order is fixed, the strip is fixed. So the question is only which order is best.

## Coming Up With The Solution

### Example 1: three names that chain

Take `ram`, `amu` and `mux`. `ram` then `amu` shares `am`, giving `ramu`. Then `mux` shares `mu`, giving `ramux`. Other orders repeat more letters, so 5 letters is best.

**Why this example?** Every pair here overlaps, but only one direction helps. It shows that the order of names matters.

### Brute force

Try every order of the names and glue them. This is right, but 12 names give about 479 million orders, far too many.

### Optimal

Compute `add[a][b]`, the letters that name `b` adds after name `a`. Keep `dp[mask][last]`, the best strip using the names in `mask` and ending with `last`. To grow it, add any unused name. A better strip is shorter, or equal in length and earlier in the dictionary. This comparison stays valid because both strips end with the same name and get the same new letters.

## Writing The Solution

Read the input, call `shortestText`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-shortest-light-strip-t-run]]

The time complexity is O(2^n · n^2 · L) and the extra space is O(2^n · n · L).

Common mistake: joining the pair with the biggest overlap first. It is a greedy guess and it fails.

**For a few items where only the set and the last one matter, use a mask plus the last item.**
