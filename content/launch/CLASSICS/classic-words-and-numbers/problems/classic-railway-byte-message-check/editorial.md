## Problem

**Say how many characters the byte message holds, or that it is not legal.**

```text
Input                    Output
6                        3
65 195 169 224 164 149
```

65 starts with 0, so it is a whole character. 195 starts with 110 and owes one byte, 169. 224 starts with 1110 and owes two bytes, 164 and 149.

## Understand The Problem

- A byte is a number from 0 to 255, so it has exactly 8 bits.
- The leading bits of a first byte say how long the character is.
- One broken character makes the whole message illegal.

> **Note:** A following byte can never start a character, and `11111xxx` never appears in a legal message.

## Coming Up With The Solution

### Example 1: a character that is cut off

Take the bytes 97, 226, 130. 97 is one character. 226 is `11100010`, so two bytes are owed. 130 is `10000010` and pays one. The message ends with one byte still owed, so the answer is `-1`.

**Why this example?** Every byte looks fine on its own, and only the end of the message shows the fault.

### Brute force

Write all bytes as one long string of bits and match it, character by character, against the four shapes. It is correct but builds a string 8 times as long for no reason.

### Optimal

Keep one counter, `need`. If `need > 0`, the byte must begin with `10`: check `b >> 6 == 2` and lower `need`. Otherwise read the shape: `b >> 7 == 0`, `b >> 5 == 6`, `b >> 4 == 14` or `b >> 3 == 30`; anything else is illegal. At the end `need` must be 0.

## Writing The Solution

Read the input, call `countCharacters`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-railway-byte-message-c-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: returning the count without checking that `need` is 0 after the last byte.

**A stream with self-describing lengths needs only a counter of what is still owed.**
