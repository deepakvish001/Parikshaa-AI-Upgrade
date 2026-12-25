## Problem

**How do you turn a line read by `fgets` into capital letters without its new line?**

```text
Input     Output
1         [NAMASTE]
namaste
```

The array holds `namaste`, then `'\n'`, then `'\0'`. Seven letters become capitals and the `'\n'` becomes a second end mark, so printing stops after `E`.

## Understand The Problem

- `fgets` reads spaces too, unlike `scanf` with `%s`, which stops at the first space.
- The string is changed where it is; nothing is returned.
- Removing the last character only means moving the end mark one place to the left.

> **Note:** check that the last character really is `'\n'`; the very last line of a file may not have one.

## Coming Up With The Solution

### Example 1: a short line with a sign

Take the bytes `o`, `k`, space, `7`, `'\n'`, `'\0'`. The walk turns `o` into `O` and `k` into `K`. The space and `7` have no capital form, so `toupper` gives them back unchanged. At `'\n'` the function writes `'\0'`. The string is now `OK 7`.

**Why this example?** it has one character of each sort the function meets.

### Brute force

Copy the line into a second array, skipping the new line and capitalising letters, then copy it back over the first. It works, but two walks and an extra array are not needed.

### Optimal

Visit the characters one after another. If the character is `'\n'`, write `'\0'` there and stop. Otherwise store `toupper` of it back into the same place, casting to `unsigned char` for the call. `toupper` changes small letters only, so spaces, digits and signs are safe without any extra `if`. Each character is looked at once.

## Writing The Solution

Read the input, call `shout`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(length) and the extra space is O(1).

Common mistake: subtracting 32 from everything from `a` upwards, which damages `{`, `|`, `}` and `~`.

**After `fgets`, deal with the new line first.**
