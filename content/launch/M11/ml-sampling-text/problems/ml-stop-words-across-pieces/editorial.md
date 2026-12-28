## Problem

**Read pieces until the glued text holds a whole stop word, then keep what stands before the earliest one.**

```text
Input                  Output
1                      "we_won_" 4
5 1
we_ wo n_t he_ma tch
the
```

After three pieces the text is `we_won_t`. The fourth piece completes `the`. Seven letters stand before it, and they are kept.

## Understand The Problem

- The number of pieces depends on where the first stop word **ends**.
- The kept text depends on where the earliest one **begins**.
- Pieces that were never read play no part.

> **Note:** A chat program that shows text while it is being written has the same trouble. It must hold back the last few letters, because they may be the beginning of a stop word.

## Coming Up With The Solution

### Example 1: three pieces and two stop words

Pieces `xa`, `bc`, `d`; stop words `abcd` and `c`. After piece 1 the text is `xa`: nothing. After piece 2 it is `xabc`: `c` is whole, `abcd` is not yet. Reading ends with 2 pieces, and `xab` is kept.

**Why this example?** `abcd` begins earlier, but it would be complete only one piece later.

### Brute force

After each piece compare every stop word at every place of the text. With 20,000 pieces of one letter that is about 200 million places, too slow in plain Python.

### Optimal

Before the new piece no stop word was whole, so a new one must end inside the new piece. It can begin at most `longest - 1` letters before that piece. Search only from there, for each stop word, and take the smallest place found.

## Writing The Solution

Read the input, call `cut_at_stop`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(b · 20 · L) and the extra space is O(L).

Common mistake: Searching each piece alone, or only together with the piece before it. With pieces of one letter a stop word of four letters covers four pieces.

**The end of a stop word tells when to stop reading, its beginning tells where to cut.**
