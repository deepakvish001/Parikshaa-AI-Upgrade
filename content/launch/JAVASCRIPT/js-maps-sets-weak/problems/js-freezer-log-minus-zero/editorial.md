## Problem

**How do you count readings when `NaN` equals itself and the two zeros must stay apart?**

```text
Input        Output
4            1 1 2 3
3 -2.5 3 3   2
```

`3` gets the counts 1, 2 and 3, `-2.5` gets 1, and there are two kinds.

## Understand The Problem

- Words such as `1` and `1.0` become the same number.
- `-0` is its own reading here.

> **Note:** `===` is wrong twice, for `NaN` and for the zeros.

## Coming Up With The Solution

### Example 1: a freezer near zero

Read `-0`, `0`, `-0`. A bare `Map` puts all three under one key and answers 1, 2, 3. With the key `"-0"` for minus zero the answers are 1, 1, 2 and there are two kinds.

**Why this example?** the two readings look equal to almost every comparison.

### Brute force

Keep a list of different readings and compare with `Object.is`, which gets both special cases right. It walks the list for every reading, which is slow when thousands of readings differ.

### Optimal

`Map` compares keys by a rule called SameValueZero: it is `===`, except that `NaN` matches `NaN`. So `NaN` needs no work at all. The zeros are still one key, so change the key only for minus zero: `Object.is(x, -0)` is true only for it, and the text `"-0"` cannot clash with any number key. Count with `get` and `set`.

## Writing The Solution

Read the input, call `makeLog`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(k).

Common mistake: turning the number into a string, because `String(-0)` is `"0"`.

**`Map` fixes `NaN` for you, but not `-0`.**
