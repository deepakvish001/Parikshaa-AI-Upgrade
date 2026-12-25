## Problem

**For each value, give the word `typeof` says and the word for what it really is.**

```text
Input     Output
4         number number
7         string string
"seven"   object null
null      object array
[1,2]
```

`7` and `"seven"` are honest. `null` and `[1,2]` both get `object` from `typeof`, so their second words are `null` and `array`.

## Understand The Problem

- The first word is never changed; it is exactly what `typeof` returns.
- Only two kinds of value need a different second word.

> **Note:** a string such as `"null"` is still a string; the quotes matter.

## Coming Up With The Solution

### Example 1: a short box

Take the values `false` and `[]`. For `false`, `typeof` gives `boolean`; it is not `null` and not an array, so the label is `boolean boolean`. For `[]`, `typeof` gives `object`; `Array.isArray` is true, so the label is `object array`. An empty array is still an array.

**Why this example?** the two values are both "empty looking", yet only one of them has an odd `typeof`.

### Brute force

You could write a separate branch for numbers, strings, booleans and so on, typing both words each time. It works, but it repeats what `typeof` already knows and gives many places to make a typing mistake.

### Optimal

`typeof` is a good answer for most values, with two famous exceptions. `typeof null` is `object`, an old mistake in the language that can no longer be fixed. An array is a kind of object, so it also says `object`. A function says `function` although it is an object too. So keep the `typeof` word and replace the second word after checking `value === null` and `Array.isArray(value)`.

## Writing The Solution

Read the input, call `label`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: testing for `null` with `!value`, which also catches `0`, `false` and the empty string.

**`typeof` is honest almost everywhere; remember `null` and arrays.**
