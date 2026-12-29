**Return the number of characters if a list of bytes (0 to 255) is a legal message, and `-1` if it is not.**

One character takes 1 to 4 bytes. Written as 8 bits, its bytes must look like this (`x` can be 0 or 1):

| bytes in the character | first byte | each following byte |
|---|---|---|
| 1 | `0xxxxxxx` | none |
| 2 | `110xxxxx` | `10xxxxxx` |
| 3 | `1110xxxx` | `10xxxxxx` |
| 4 | `11110xxx` | `10xxxxxx` |

The message is **legal** if it can be cut, from start to end, into whole characters of these shapes. Only the leading bits matter.

Write the function `countCharacters(bytes)` (in Python and C: `count_characters`).
