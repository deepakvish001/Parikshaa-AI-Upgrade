## Problem

**Remove small boxes and split big ones inside the same dictionary.**

```text
Input      Output
2 2        3
dolo 12    dolo+ ors
ors 3      dolo 10
split 10
low 4
```

The split moves 2 tablets from dolo to a new box. The check for fewer than 4 then removes both ors and that new box, and dolo keeps 10.

## Understand The Problem

- The program keeps its own dictionary, so building a new one inside the function changes nothing.
- A split uses the boxes and counts from the start of the call.

> **Note:** exactly `limit` tablets is enough to stay.

## Coming Up With The Solution

### Example 1: a box and its plus box

Let `a` hold 12 and `a+` hold 9, with size 8. The copy says 12 and 9. `a` drops to 8 and `a+` gets 4, so it holds 13. Then `a+` is handled with its copied 9: it loses 1 to `a++` and holds 12. The order of the two does not change the result.

**Why this example?** a live count would give a different answer.

### Brute force

Make a complete new shelf for every command and copy it back. It works, but it is long and it is easy to forget the copying back.

### Optimal

A dictionary must not change size while it is being looped over, so loop over `list(stock.items())`. That list is also the picture of the shelf at the start. Subtract the extra from the real box and add it to the plus box with `get`, so earlier tablets stay.

## Writing The Solution

Read the input, call `remove_low`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * boxes) and the extra space is O(boxes).

Common mistake: looping over `stock` and using `del` inside, which raises `RuntimeError`.

**Walk over a copy, change the original.**
