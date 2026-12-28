## Problem

**For each tool call, count the strangers' pages whose text could have got into its arguments, and stop risky calls that nobody agreed to with open eyes.**

```text
Input       Output
1           run 0
5 4         run 1
00100       stop 1
00100       run 1
00011
00000
00000
01000
00010
00010
00001
00001
01000
1011
-1 -1 0 1
```

The page gets through the note into piece 4 but not into the sealed piece 3, so call 0 is clean and call 2 is stopped.

## Understand The Problem

- A page counts once, however many ways it takes.
- A sealed piece takes nothing in, but what it says may be read by others.
- An old yes does not cover pages that came later.

> **Note:** The gate never reads the text for bad words. A clever page finds words no list knows, but it cannot hide where it came from.

## Coming Up With The Solution

### Example 1: three notes

Page 0 is read for note 1, note 1 for note 2, and page 3 for note 2. After one reading note 2 holds page 3 and note 1 holds page 0. After two readings note 2 holds both. A call with note 2 has a count of 2, so a yes given with 1 page on the screen is too old.

**Why this example?** The first page arrives one round later than the second, so stopping after one round misses it.

### Brute force

Walk backwards from each call to all it depends on. With 500 calls and 500 pieces that is up to 125 million looks into the table.

### Optimal

Clear the columns of sealed pieces and put 1 on the diagonal. The product of the table with itself, made boolean, covers twice as many readings; repeat until nothing changes, at most about ten times. The rows of the pages times `uses` say which page reaches which call. Count the positive entries in each column.

## Writing The Solution

Read the input, call `desk_gate`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^3 log n) and the extra space is O(n^2 + q n).

Common mistake: Going over the pieces once in order. Notes are rewritten, so text also travels to smaller numbers.

**Trust follows the way a text came, not how it sounds.**
