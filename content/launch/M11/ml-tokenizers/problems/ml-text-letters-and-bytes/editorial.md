## Problem

**Turn a list of character numbers into the bytes a model reads, and tell how many bytes each character takes.**

```text
Input         Output
2             3 6
3             1 2 3
65 233 2325   65 195 169 224 164 149
2             2 4
2361 33       3 1
              224 164 185 33
```

65 is below 128 and stays as it is, 233 splits into 195 and 169, and 2325 splits into 224, 164 and 149: 6 bytes for 3 characters.

## Understand The Problem

- `sizes` has one number for each character; `ids` is one long row of bytes.
- The first byte of a character tells how many bytes belong to it.
- A Hindi vowel sign is a character of its own, with its own three bytes.

> **Note:** This is why character count and byte count differ, and why the same message can be three times as long for the model in another script.

## Coming Up With The Solution

### Example 1: the number 2309

2309 is between 2048 and 65535, so three bytes. 2309 = 36 · 64 + 5, so the last group is 5 and the last byte 133. Then 36 = 0 · 64 + 36, so the middle byte is 164. What is left is 0, and the first byte is 224. The bytes are 224, 164, 133.

**Why this example?** The first group is 0 here, and still its byte must be written.

### Brute force

Go letter by letter and let `encode` make the bytes. It is right and linear, but every character passes through a Python loop.

### Optimal

Three comparisons on the whole array give the sizes. A table of shape (n, 4) holds a byte for every place: move the number right by 6 bits for each byte still behind it, keep 6 bits, add 128. The first column gets its own marker. A mask then reads out the used places in row order, which is text order.

## Writing The Solution

Read the input, call `letter_bytes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Placing a border one step off. 127 is the last one-byte number, so 128 already takes two.

**The size of the number decides how many bytes, and the bits fill them from the right.**
