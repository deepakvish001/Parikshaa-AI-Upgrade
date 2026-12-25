## Problem

**Append as few letters as possible to `t` so that `p` appears at least `k` times.**

```text
Input   Output
3       6
xxab
abab
```

The strip `xxab` ends with half of `abab`. Two letters finish it, and every further copy shares 2 letters with the one before, so the total is 2 + 2 + 2.

## Understand The Problem

- Appearances already inside `t` count towards `k`.
- Appearances may share letters, both old and new ones.
- `k` is huge, so the copies cannot be built one at a time.

> **Note:** The answer can reach about 10^14, so use a 64-bit number.

## Coming Up With The Solution

### Example 1: a slogan whose end is also its start

Take `t = qab`, `p = aba`, `k = 3`. Nothing appears yet and the end `ab` matches 2 letters. One letter finishes the first copy. The border of `aba` is `a`, so each next copy costs 2. The total is 1 + 2 + 2 = 5.

**Why this example?** The slogan is not made of repeated blocks, yet copies of it still overlap.

### Brute force

Try all ways of adding 0, 1, 2 and more letters and count the appearances each time. This grows exponentially and is hopeless for more than about 20 letters.

### Optimal

Run KMP over `t`. It counts the appearances and leaves the longest end of `t` that is a proper start of `p`, say `j` letters. If there are already `k`, the answer is 0. Otherwise the first new appearance needs `m - j` letters. After a full `p`, the longest reusable part is its longest border `b`, so each of the remaining appearances needs `m - b` letters. Multiply instead of looping.

## Writing The Solution

Read the input, call `lettersToAdd`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:slogan-seen-k-times-append-run]]

The time complexity is O(n + m) and the extra space is O(m).

Common mistake: adding `m` letters for every extra copy, or setting the KMP state to 0 after a match.

**The KMP state shows what is already typed; the longest border shows what the next copy can reuse.**
