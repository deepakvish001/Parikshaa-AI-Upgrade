## Problem

**How do you keep apart a bed that left and a bed that is only waiting to be counted?**

```text
Input       Output
5           waiting
list 4      6
ask 4       gone
count 4 6   beds 1
ask 4
ask 9
```

Bed 4 exists with no count, so it is waiting, and later it shows 6. Bed 9 is not a key at all, so it is gone. One key is left.

## Understand The Problem

- Reading a missing key and reading a waiting bed both give `undefined`.
- The last line counts keys, so a removed bed must really be removed.

> **Note:** `0` clothes is a real count, and listing again must not erase it.

## Coming Up With The Solution

### Example 1: one busy bed

List bed 2: the book is `{ 2: undefined }`, and `2 in book` is true. Count 3 clothes, then list it again: nothing changes. Now let it leave with `delete`: `2 in book` is false and there are no keys. Had we written `book[2] = undefined`, the key would still be there.

**Why this example?** it shows both ways of having `undefined`.

### Brute force

Keep an array of listed beds next to the values and search it each time. It gives the right answers but holds the same fact in two places, and every search takes as long as the list is.

### Optimal

The object already knows its keys. `bed in book` answers the question of existence, `delete` ends it, and only then does the value matter: `undefined` means waiting, anything else is the count.

## Writing The Solution

Read the input, call `runLaundry`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(beds).

Common mistake: testing `book[bed] === undefined` to mean gone, or `!book[bed]`, which also catches `0`.

**Ask `in` about the key and `===` about the value.**
