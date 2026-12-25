## Problem

**How do you serve a queue when each slip must see the stock left by the slips before it?**

```text
Input      Output
2 3        yes
crocin 5   no
ors 2      yes
crocin 3   stock: 2 0
crocin 3   open writes: 0
ors 2
```

Crocin starts at 5. Slip one saves 2. Slip two reads 2 and needs 3, so it is refused. Slip three reads 2 packets of ors and takes both.

## Understand The Problem

- A slip is one read and, if served, one write.
- The order of the queue decides who gets the last strips.
- `open writes: 0` means you waited for every save.

> **Note:** the register may finish a newer call before an older one.

## Coming Up With The Solution

### Example 1: two slips, one strip

Stock is 1 and two slips want 1 each. Together, both read 1, both write 0 and both say yes: the pharmacy has promised 2 strips out of 1. In a loop, the first reads 1, writes 0 and is served. Only then does the second read, and it sees 0.

**Why this example?** it is the smallest case where running together gives a wrong answer.

### Brute force

Map every slip to a promise and use `Promise.all`. It looks neat and is right when all medicines differ, but slips of one medicine all read the old count.

### Optimal

Use `for...of`, because `await` inside it really pauses the loop. Read the count, compare with `>=`, and if there is enough, await the write before going on. Do not use `forEach`: it ignores the promises of its callback. Chains per medicine could run side by side, but one plain loop is correct and simple.

## Writing The Solution

Read the input, call `serveQueue`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: calling `store.write` without `await`; the next read can then run before the count is saved.

**Shared data that is read and then written needs one step at a time.**
