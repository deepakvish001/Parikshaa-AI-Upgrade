## Problem

**How can two objects each walk through their own text and remember where they stopped?**

```text
Input             Output
CS101 and MA202   CS101 0
PH303             PH303 0
5                 MA202 10
A next            none
B next            CS101 0
A next
A next
A next
```

A finds its first code, then B works on its own text. A continues after `CS101`, later finds nothing, and therefore starts over at `CS101`.

## Understand The Problem

- The position is per scanner.
- A code is judged with its real neighbours, wherever the search starts.

> **Note:** `exec` itself resets `lastIndex` to 0 after a failure.

## Coming Up With The Solution

### Example 1: a search that starts in a word

Take `KAB555 MN777` and call `seek(1)`. The search may start at index 1, where `AB555` begins. The lookbehind reads index 0 and sees `K`, so this place is refused. The search moves on and finds `MN777` at index 7. A search in `text.slice(1)` would see `AB555` at the start and accept it.

**Why this example?** it separates starting late from cutting the text.

### Brute force

Loop over start indexes and test five characters and two neighbours each time. Correct, but long.

### Optimal

Give every object its own pattern with `g`. `seek(p)` writes `p` into `lastIndex`. `next()` calls `exec`: the engine searches from `lastIndex`, lookarounds still see the whole string, a success leaves `lastIndex` just past the match, and a failure sets it to 0. All the rules of the statement are exactly this behaviour, so the object needs no extra field.

## Writing The Solution

Make one `CodeScanner`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * length) and the extra space is O(length).

Common mistake: keeping one global pattern outside the class; then one shelf moves the position of the other.

**A global pattern has a memory, so know who owns it.**
