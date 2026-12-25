## Problem

**How do you turn an object with numbered keys and a `length` into a full array, marking the missing balls?**

```text
Input   Output
3 3     3
1 4     4 1 6
2 1
3 6
```

All three keys exist in the first sample, so nothing needs a dash and the runs come out in key order.

## Understand The Problem

- The input is an object, so `card.map` does not exist.
- A missing key and a recorded `0` are different things.
- The result must have `card.length` elements, even at the end.

> **Note:** an object that has a `length` and number keys is called array-like.

## Coming Up With The Solution

### Example 1: two gaps and one zero

Take `{length: 4, "1": 0}`. `Array.from` visits index `0`: there is no key, so it reads `undefined`, and the function returns `"-"`. Index `1` holds `0`; `??` keeps it because `0` is not `undefined` or `null`. Indexes `2` and `3` are missing again. The result is `- 0 - -`.

**Why this example?** it shows both traps at once, a zero that must stay and gaps at the end that must not be dropped.

### Brute force

A plain loop from `0` to `length - 1` that pushes either the value or a dash. It costs `O(n)` and is correct, only longer to write.

### Optimal

`Array.from(card, fn)` walks every index from `0` up to `length - 1`, whether the key exists or not, and calls `fn` on what it reads. So the result is a dense array of the right size, and `r ?? "-"` replaces only the missing values. `Object.keys` would list only the recorded balls, and `map` borrowed with `call` skips missing keys and leaves holes.

## Writing The Solution

Read the input, call `overCard`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: writing `r || "-"`, which also throws away a recorded `0`.

**`Array.from` fills every index; `??` replaces only what is really missing.**
