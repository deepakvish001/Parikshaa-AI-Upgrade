## Problem

**How do you build a growable text whose saved states stay exactly as they were?**

```text
Input              Output
9                  10 welcomeall
insert 1 welcome   7 welcome
insert 2 bye       no
save               text 2
type 1 all         welcome
delete 2           bye
show 1
load 1
show 1
load 2
```

The snapshot holds `welcome` and `bye`. Typing and deleting change only the current text, so `load 1` brings `welcome` back. `load 2` asks for a state that was never saved.

## Understand The Problem

- The text is an array of `Line` structs, and each line owns its letters.
- A snapshot can be loaded any number of times.
- The word you receive is overwritten after the call.

> **Note:** there are two levels of memory to copy, the line array and the letters.

## Coming Up With The Solution

### Example 1: loading twice

Save a text with the one line `lamp`. Load it, then type `post` into the line. If load had handed the snapshot's own memory to the text, the saved line would now be changed too, and the next load would show `lamppost`. With a fresh copy on load, it shows `lamp`.

**Why this example?** one load hides the mistake; the second one reveals it.

### Brute force

Rebuild every line and the line array at exact size after every change. It is correct but copies all the letters each time.

### Optimal

A line grows its buffer with `realloc` when `len + extra + 1` exceeds `cap`. Insert grows the line array the same way, shifts structs down and stores a new line. Delete frees the letters and shifts up. `copyText` allocates a new array and new letters for every line. `restoreText` first makes a copy of the snapshot, then frees the old text, then stores the copy.

## Writing The Solution

Read the input, call `copyText`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * total letters) and the extra space is O(saves * total letters).

Common mistake: writing `return *t;` as the snapshot, which copies three fields and shares all memory.

**Copy on save and copy on load, so a saved state has only one owner.**
