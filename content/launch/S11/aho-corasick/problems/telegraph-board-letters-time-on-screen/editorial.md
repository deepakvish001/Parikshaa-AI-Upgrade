## Problem

**For every word, add up how many times it is on the board after each key.**

```text
Input   Output
5 2     2 7
ab<ab
ab
a
```

The board passes through `a`, `ab`, `a`, `aa`, `aab`. `ab` appears in two of these, and `a` appears 7 times across them.

## Understand The Problem

- A word on the board is counted again after every key, as long as it stays.
- `<` only removes the last letter, so the letters before it keep their places.
- A total can reach about 5 billion, so it needs 64 bits.

> **Note:** Searching the board again after every key is far too slow. Count how long each occurrence lives instead.

## Coming Up With The Solution

### Example 1: typing, erasing and typing again

Take the keys `aa<a` and the word `aa`. The board is `a`, `aa`, `a`, `aa`. The second letter lives for 1 key, and the second letter typed last also lives for 1 key. The total is 2.

**Why this example?** The same text appears twice through a backspace, and each life is counted on its own.

### Brute force

Rebuild the board after each key and search it for every word. With 10^5 keys and thousands of words this is billions of steps.

### Optimal

An occurrence is born when its last letter is typed and dies when that letter is erased. Build the automaton of the words and keep a stack with one state per letter on the board. When a letter leaves, add the number of keys it lived to its state; do the same for the letters left at the end. A state's time also belongs to every word that is a suffix of it, so pass the sums along failure links from deep states to shallow ones. Read each word's total at its end node.

## Writing The Solution

Read the input, call `screenTime`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:telegraph-board-letters-time-o-run]]

The time complexity is O(n + 26 · L), L is the total length of the words and the extra space is O(26 · L + n).

Common mistake: walking the failure links at every key. The usual promise of linear time needs a text that only grows, and backspaces break it. Use a full transition table.

**With undo, keep the states on a stack and make each step cost one lookup.**
