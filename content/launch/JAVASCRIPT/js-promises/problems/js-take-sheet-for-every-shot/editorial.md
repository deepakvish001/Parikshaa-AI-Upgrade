## Problem

**How do you report the outcome of every entry, even when some of them talk more than once?**

```text
Input    Output
3 3      ready 2
v 5      ok:5 ok:8 no:2
p
p
3 no 2
2 ok 8
3 ok 4
```

The number 5 is ready at once. The other two settle at events 1 and 2, so the report is complete then, and the third event changes nothing.

## Understand The Problem

- A rejection is just another result here; the outer promise never fails.
- "Settles once" holds for real promises, but a thenable is only an object with a method.
- The array follows the entries, not the finishing order.

> **Note:** with no entries you must resolve yourself.

## Coming Up With The Solution

### Example 1: a repeating radio

Take two units, a radio and a promise. You wrap both. The radio says "ok 4" twice. The wrapper promise takes the first and drops the second, so your handler runs once and one entry is still missing. When the promise fails with 6, the count reaches zero and the report is `ok:4 no:6`.

**Why this example?** if the handler had run twice, the count would have hit zero with the second unit still silent.

### Brute force

A loop with `await` inside `try` and `catch` gives correct strings, because `await` wraps a thenable too. But it asks each entry only when its turn comes, so a thenable is subscribed late.

### Optimal

Keep an array of size `n` and a counter. For each entry call `Promise.resolve(item).then`. Both handlers write at the entry's index and lower the counter; at zero, resolve. `Promise.resolve` calls the thenable's `then` for you, once, and the new promise can change state only once, so repeats and throws are handled by the language.

## Writing The Solution

Read the input, call `reportAll`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: calling `item.then` directly, which lets a noisy thenable lower the counter again and again.

**Never trust a thenable; hand it to `Promise.resolve`.**
