## Problem

**Which wrapper fixes some arguments of a function, leaves blank places, and fills them at each call?**

```text
Input        Output
3            7 10
B 0 2 _ 10   8 10 9
C 1 1 7
C 1 2 8 9
```

The blank stands first, so the given value goes in front of the fixed 10. Anything more comes after the 10.

## Understand The Problem

- The template is the pair `fn` and `preset`; the returned function keeps both alive.
- A template built on another one needs no special code: its function is the `fn` of the new one.

> **Note:** 0 is a real value and must be passed as 0.

## Coming Up With The Solution

### Example 1: two blanks, three values

Let `preset` be `HOLE, 50, HOLE` and call it with `4, 0, 9`. The first blank takes 4, the 50 stays, the second blank takes 0. One value, 9, is left and goes to the end. The base gets `4 50 0 9`. Calling the same template again with `1` gives `1 50 x`.

**Why this example?** the second call starts from the same blanks as the first.

### Brute force

Keep each template as data and, at every call, write the merging code again wherever the bill is made. The same loop is then repeated in many places.

### Optimal

`partial` returns `(...later) => ...`. Inside, a counter `used` starts at 0. `preset.map` builds a new array and takes `later[used++]` at every `HOLE`; reading past the end gives `undefined`, which is what the statement asks. Then `fn` gets that array followed by `later.slice(used)`. `preset` is only read.

## Writing The Solution

Read the input, call `partial`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * d * k) for templates d deep and the extra space is O(q * k).

Common mistake: writing the values into `preset` itself; the first bill looks right and every later bill carries the values of the first.

**Keep the template frozen and make a fresh argument list for every call.**
