## Problem

**Print the words that are made of two or more other words of the list.**

```text
Input       Output
7           2
clap        clapboard
board       spotlight
clapboard
spot
light
spotlight
lights
```

`clapboard` splits into `clap` and `board`, and `spotlight` into `spot` and `light`. No other word splits fully.

## Understand The Problem

- The pieces must cover the whole word with nothing left over.
- A piece may repeat, but the word itself is not a piece.
- The output keeps the order of the input.

> **Note:** A piece is always shorter than the word, so no word needs to be removed before checking it.

## Coming Up With The Solution

### Example 1: a long first piece that misleads

Take `red`, `redcar`, `carpet` and `redcarpet`. In the last word, `redcar` fits at the start, but `pet` is not in the list. `red` also fits, and then `carpet` finishes the word. So it is stitched.

**Why this example?** A quick choice of the longest piece fails here, so more than one cut must be kept open.

### Brute force

For every word, try each prefix length and every earlier cut, and look up the piece in a set. It is right, but it copies a new substring for every pair of cuts.

### Optimal

Store all words in a trie. For one word, fill a table from the back. Position `i` is good if walking the trie from `i` meets the end of a list word at a good position, and that piece is not the whole word. Position after the last letter is good. A dead position stays false and is never explored again, so each word costs at most its length times the longest word.

## Writing The Solution

Read the input, call `joinedNames`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-banner-names-made-of-o-run]]

The time complexity is O(S · L) and the extra space is O(S · 26).

Common mistake: cutting greedily, or searching again from a position that already failed, which becomes exponential on inputs like many copies of one letter.

**Remember which cut positions are dead, and each position is solved only once.**
