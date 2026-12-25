## Problem

**When do two nested cards mean the same thing, although they are two different objects?**

```text
Input                                    Output
1                                        same
{"runs":54,"out":false,"_note":"rain"}
{"out":false,"runs":54}
```

In sample 1 the public keys on both sides are `runs` and `out`, with the values 54 and `false`. Their order and the note do not count.

## Understand The Problem

- `===` on two objects asks whether they are one and the same object, not whether they look alike.
- `a[k]` gives `undefined` both for a missing key and for a key that holds `undefined`.

> **Note:** `typeof` says `"object"` for arrays and for `null`.

## Coming Up With The Solution

### Example 1: two small score lines

Compare `{"over":3,"ball":[1,4]}` with `{"ball":[1,4],"over":3}`. Both are objects with two keys. `over` exists on both sides and 3 is 3. `ball` is an array on both sides, with length 2; 1 equals 1 and 4 equals 4. No difference was found, so the answer is same.

**Why this example?** the order of the keys differs, yet every single value matches.

### Brute force

Turn each card into text with its keys sorted and private keys dropped, then compare the texts. It is right if `undefined` is written as its own mark, but it builds the whole text even when the first key already differs.

### Optimal

Start with `===`, which settles equal plain values. If either side is not an object, or is `null`, they differ. Both must be arrays or neither. Arrays compare length and then index by index. Objects filter out the private keys, compare the two counts, and for each key ask `Object.hasOwn` on the other side before comparing the values with a recursive call.

## Writing The Solution

Read the input, call `sameCard`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s) and the extra space is O(d).

Common mistake: comparing `a[k]` with `b[k]` without asking whether `b` has the key.

**Same kind, same keys, same values, all the way down.**
