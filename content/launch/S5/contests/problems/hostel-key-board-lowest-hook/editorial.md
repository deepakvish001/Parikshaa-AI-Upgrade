## Problem

**Print the hook for each returned key and count the keys that end on a hook other than their own.**

```text
Input   Output
4 6     1
1 1     2
1 3     3
2 3     3
1 2
2 1
2 2
```

Keys 1 and 3 are taken, so hooks 1 and 3 are empty. Key 3 returns and takes hook 1. Later keys 1 and 2 land on hooks 2 and 3, and only key 4 stays home.

## Understand The Problem

- Taking a key empties the hook it is on, which may not be its own.
- A return always uses the smallest empty hook.
- Keys still out are not counted at the end.

> **Note:** After a few wrong hangings, key `x` is no longer on hook `x`, so you must remember where each key is.

## Coming Up With The Solution

### Example 1: a key taken twice

Take 4 hooks. Keys 2 and 4 leave. Key 4 comes back first and goes to hook 2. Then key 4 is taken again, now from hook 2. Key 2 returns and goes to hook 2 as well.

**Why this example?** A program that empties hook `x` when key `x` is taken goes wrong on the second take of key 4.

### Brute force

Keep the board as a list and at every return scan from hook 1 for an empty place. With 10^5 entries and empty hooks far away, that is billions of looks.

### Optimal

Keep `where[x]`, the hook of key `x`, and a min-heap of empty hooks. A take pushes `where[x]` into the heap and sets `where[x]` to 0. A return pops the smallest hook, stores it in `where[x]` and prints it. At the end count the keys with `where[x]` neither 0 nor `x`. Each entry costs `O(log n)`.

## Writing The Solution

Read the input, call `keyBoard`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hostel-key-board-lowest-hook-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: giving the key its own hook when that one is empty, although the guard does not read numbers.

**For "smallest free place", keep the free places in a min-heap.**
