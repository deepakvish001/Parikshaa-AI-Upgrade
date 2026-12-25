## Problem

**Count all occurrences of the listed words in a song given as joins of parts.**

```text
Input   Output
5 2     4
0 a
0 b
1 2
3 3
4 1
aba
b
```

Part 5 is `ababa`. It holds `aba` at places 1 and 3, and `b` at places 2 and 4, so the total is 4.

## Understand The Problem

- A part is built only from earlier parts, so the parts can be processed in order.
- The song can have far more letters than there are atoms of time, so it is never written out.
- A word listed twice counts twice.

> **Note:** A part behaves like a machine: you enter it in some state and you leave it in another, having found some matches.

## Coming Up With The Solution

### Example 1: a join that creates a match

Let part 1 be `n`, part 2 be `a`, part 3 = `n` then `a`, and part 4 = part 3 twice, so `nana`. With the word `an`, parts 1 to 3 hold no match. Entering part 3 the second time, the matcher already remembers `a`, so the `n` completes `an`. The count is 1.

**Why this example?** The only match lies across the join, which a count made for each part alone would miss.

### Brute force

Write out every part and search the song. The length can double with every part, so after 60 parts nothing fits in memory.

### Optimal

Build the automaton of the words, and for every state the number of words that are a suffix of it, repeats included. The state is all that the matcher remembers, so a part is fully described by two arrays over the states: the state on leaving and the matches inside. A single letter gives one automaton step. For a part made of parts x and y, read x from state q, then read y from the state x ended in, and add the two counts modulo 1000000007. The answer is the count of part s from the start state.

## Writing The Solution

Read the input, call `countInSong`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:song-sheet-shorthand-brand-nam-run]]

The time complexity is O(26 · L + s · L), L is the total length of the words and the extra space is O(s · L).

Common mistake: adding the counts of the two parts as if each started fresh. That loses every word that crosses the join.

**When a text is built by joining, store what each piece does to every state.**
