## Problem

**How do you build one increasing endless list out of several endless lists, reading no more than needed?**

```text
Input          Output
1              0 5 10 15 20
2 0 10 5 5 5   3 4
```

The services give 0, 10, 20 and 5, 10, 15. The board shows 0, 5, 10, 15, 20. The first source was read three times and the second four times, since nothing is fetched after the last minute.

## Understand The Problem

- A shared minute moves every source that has it.
- The read counts fix when a source may be asked: only when the generator is resumed.

> **Note:** the code after a `yield` runs only when another value is asked for.

## Coming Up With The Solution

### Example 1: a shared minute

Take services from 2 every 2 and from 3 every 3. The waiting values are 2 and 3, so 2 goes out. On resume the first source moves to 4. Then 3 goes out and the second moves to 6. Then 4 goes out. Next 6 is in both, goes out once, and both move.

**Why this example?** it has single and shared minutes.

### Brute force

Take the first `k` values of every source, sort them and remove repeats. This needs `k`, which a generator does not know, and it reads far more than needed; collecting whole sources never ends.

### Optimal

`every` is a loop with no end condition and one `yield`; that is safe because it stops at each `yield`. `together` first reads one value from each iterator. Then for ever: find the smallest waiting value, yield it, and after being resumed replace each waiting value equal to it. Because the replacing comes after the `yield`, a board that stops asking causes no extra read.

## Writing The Solution

Read the input, call `together`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s) per minute and the extra space is O(s).

Common mistake: fetching the next values before the `yield`. The minutes are right, but the sources are read once more than needed.

**With endless data, advance only what you have just used, and only when asked again.**
