## Problem

**How many characters does a name hold before its end mark?**

```text
Input   Output
2       2
Om      5
Aarav
```

`Om` is stored as `O`, `m`, `'\0'`, so the walk stops at index 2. `Aarav` stops at index 5.

## Understand The Problem

- The size of the array is 41 for every name; it says nothing about the length of the word in it.
- The end mark `'\0'` is not a character of the name and is not counted.

> **Note:** the digit `'0'` is an ordinary character with the value 48; the end mark `'\0'` has the value 0.

## Coming Up With The Solution

### Example 1: a short name after a long one

Suppose the array first held `Kiran` and then `Bo` is read into it. The bytes are now `B`, `o`, `'\0'`, `a`, `n`, `'\0'`. The walk looks at `B` (count 1), at `o` (count 2), then meets `'\0'` and stops. The answer is 2, although `a` and `n` are still there.

**Why this example?** it shows that only the first end mark decides where the word stops.

### Brute force

Copy the characters one by one into a second array until the end mark, then report how many were copied. It is correct, but the second array is not needed, because only the number is asked.

### Optimal

Start a counter at 0. While `s[n]` is not `'\0'`, add one to `n`. Each step looks at exactly one character, and the loop ends because every C string has an end mark. The counter then equals the number of characters before it. The library function `strlen` does this same walk; writing it once yourself shows what it costs: one step for every character.

## Writing The Solution

Read the input, call `name_length`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(length) and the extra space is O(1).

Common mistake: looping over the whole array and counting the bytes that are not zero; old letters after the end mark are then counted again.

**A C string ends at its first `'\0'`, not at the end of its array.**
