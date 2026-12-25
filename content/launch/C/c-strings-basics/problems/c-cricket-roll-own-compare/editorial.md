## Problem

**How do you order two names by hand so that capitals make no difference?**

```text
Input         Output
2             -1 1
anil arun     0 5
kapil kapil
```

In `anil` and `arun` the first letters match and the second letters, `n` and `r`, differ, so the answer is `-1` with one matching character. `kapil` against itself matches all five and gives `0`.

## Understand The Problem

- The answer is only the order, `-1`, `0` or `1`, never a difference of character codes.
- `*same` counts matching positions from the start and stops at the first mismatch.

> **Note:** `ravi` comes before `ravindra` because it ends first.

## Coming Up With The Solution

### Example 1: a name that is the start of another

Take `Om` and `OMKAR`. Position 0 matches as `o`, position 1 as `m`. At position 2 the first name holds `'\0'` and the second holds `k`. The loop stops with `i = 2`. Since `0` is smaller than the code of `k`, the answer is `-1`, and two characters matched.

**Why this example?** the end mark itself decides the order, so no length needs to be found.

### Brute force

Make small-letter copies of both names, find where they first differ, and compare there. It is right, but it needs two extra arrays.

### Optimal

Walk one index over both strings while `a[i]` is not `'\0'` and the lowered characters are equal. If `b` ends first, its `'\0'` will not match, so the loop stops by itself. Then compare the lowered characters at `i`. Pass each `char` to `tolower` as `unsigned char`.

## Writing The Solution

Read the input, call `compareNames`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: comparing the raw characters, which puts `Zaheer` before `amit` because capital codes are smaller.

**The end mark is the smallest character, so a shorter prefix comes first without extra work.**
