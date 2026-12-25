## Problem

**Build the tune from the fewest blocks of the tape, each played forward or backward.**

```text
Input      Output
srgmp      4
grsmpgrm
```

The tune splits into `grs`, `mp`, `gr`, `m`. `grs` is `srg` backward and `gr` is `rg` backward.

## Understand The Problem

- A piece is a substring of the tape or of the reversed tape.
- The same block may be used many times.
- A note that is missing from the tape gives `-1`.

> **Note:** A piece must not run from the end of the tape into the reversed tape, so put a separator between them.

## Coming Up With The Solution

### Example 1: taking the longest piece

Take tape `abc` and tune `cbab`. At place 0 the longest piece is `cba`, from the reversed tape. At place 3 the longest piece is `b`. The answer is 2.

**Why this example?** It shows a long backward piece followed by a short forward one.

### Brute force

Try every last piece for every prefix of the tune. That is over a billion checks, each scanning the tape.

### Optimal

Every beginning of a usable piece is usable too. So taking the longest piece is never worse: what is left is an ending of what another choice would leave, and it needs no more pieces. To find the longest piece at each place, sort all suffixes of `tape#reverse$tune`. The common prefix of two sorted entries is the smallest LCP between them, so it only shrinks as they move apart. One pass down and one pass up give each tune suffix its match with the nearest tape entry.

## Writing The Solution

Read the input, call `fewestPieces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:new-tune-spliced-from-old-tape-run]]

The time complexity is O((n + m) log(n + m)) and the extra space is O(n + m).

Common mistake: looking only at the entry right next to a tune suffix. That entry may be another tune suffix.

**The longest match with another text sits at its nearest neighbour in sorted order.**
