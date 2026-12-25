## Problem

**For each called name, how many register names come before it, equal it, and come after it?**

```text
Input   Output
3 2     1 1 1
Meena   0 0 3
Kabir
Zoya
Meena
Arun
```

For `Meena`, the name `Kabir` starts with an earlier letter and `Zoya` with a later one, so the answer is one of each.

## Understand The Problem

- Two strings are the same only when every character matches and both end together.
- Order is by character codes, so capitals come first.

> **Note:** `==` on two arrays compares their addresses, not their letters.

## Coming Up With The Solution

### Example 1: a short name and a longer one

Take the register `Om`, `Omkar`, `om` and call `Om`. `strcmp("Om", "Om")` is zero, so `same` becomes 1. `strcmp("Omkar", "Om")` is positive, because after two equal letters one string has ended and the other goes on: `after` becomes 1. `strcmp("om", "Om")` is positive too, since small `o` has a larger code than `O`. The answer is `0 1 2`.

**Why this example?** it shows a prefix and a case difference together.

### Brute force

Compare the called name with every register name and count. That is at most a million comparisons of short strings, which is fast enough.

### Optimal

Walk the register once. Store the result of `strcmp(names[i], called)` in `r`. If `r < 0` the register name is earlier, if `r == 0` it is the same, otherwise it is later. The C standard promises only the sign of `r`. Some libraries return the difference of two character codes, so a test such as `r == 1` can fail for names that are clearly in order.

## Writing The Solution

Read the input, call `match_name`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n * 20) and the extra space is O(1).

Common mistake: using `strncmp` with the length of the called name, which counts `Omkar` as equal to `Om`.

**Read the sign of `strcmp`, never its exact value.**
