## Problem

**How do you close all gates and still keep every error, with the first one on top?**

```text
Input       Output
3           closed 3: gate 3, gate 1
3 0 1 0 1   closed 2: train, gate 1
2 1 1 0     closed 2: ok
2 0 0 0
```

In the first train the gates close as 3, 2, 1. Gate 3 jams first and becomes the main error, and gate 1 is attached to it.

## Understand The Problem

- Closing goes from gate `k` down to gate 1.
- A train problem happens before any closing, so it is always the main error when present.

> **Note:** every gate is closed, also after a jam.

## Coming Up With The Solution

### Example 1: two jams

Take 3 gates where gates 1 and 2 jam and the train is fine. The body ends normally. Gate 3 closes quietly. Gate 2 throws `gate 2`, and this is now travelling outwards. Gate 1 is closed on the way and throws `gate 1`; Java adds it to `gate 2`. The line is `closed 3: gate 2, gate 1`.

**Why this example?** it shows that the main error may come from a close too.

### Brute force

Close the gates in a backward loop with a `try` and `catch` around each, remember the first exception, and call `addSuppressed` for later ones. It works, but it is long and each part is easy to forget.

### Optimal

try-with-resources already does this bookkeeping. If the block throws and then `close()` throws, the block's exception goes on and the close error is stored inside it. If the block ends well, the close error is thrown normally. Put one `try` per gate, one inside another, using a method that calls itself. Each outer level sees the same main exception and adds its own jam to it, so the list comes out in closing order.

## Writing The Solution

Read the input, call `run`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total gates) and the extra space is O(k).

Common mistake: closing in a `finally` block, where a new exception replaces the old one and the old one is lost.

**try-with-resources keeps the first error; finally can throw it away.**
