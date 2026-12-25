## Problem

**Find the first allowed tag of the same length that comes after the given one.**

```text
Input   Output
3 3 4   caa
abb
ac
ba
bb
bc
```

Keeping `ab` or `a` fails, and `b` leads nowhere. The first letter becomes `c` and the rest is `aa`, giving `caa`.

## Understand The Problem

- A tag is allowed when none of the words is a piece of it.
- The old tag may itself be unlucky, so only its clean beginning can be kept.
- It is not enough that the next letter is safe: the tag must reach full length.

> **Note:** Read the tags through an automaton; an unlucky state is one that has a word as a suffix.

## Coming Up With The Solution

### Example 1: a safe letter that is a trap

With letters `a`, `b` and words `ba`, `bb`, the tag `ab` of length 2 is followed by `b?` only. The letter `b` is safe, but nothing safe can follow it. So the answer is `NONE`.

**Why this example?** Checking one letter at a time would accept `b` and then get stuck.

### Brute force

Try every tag in order. Between two allowed tags there can be an astronomical number of unlucky ones.

### Optimal

For each safe state, find the longest run of safe letters that can still follow. Remove states with no safe way out, one after another, and give each removed state one more than its best next state. The states never removed can reach a cycle, so their run is endless. The new tag keeps as long a prefix of the old one as possible: try positions from the right, but only within the clean prefix, and at each try the letters bigger than the old one in order. A letter works if its state has room for the letters still needed. After it, always add the smallest letter that keeps enough room. Each position costs at most k tries.

## Writing The Solution

Read the input, call `nextTag`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:post-parcel-next-printable-tag-run]]

The time complexity is O(k · L + k · n), L is the total length of the words and the extra space is O(k · L + n).

Common mistake: testing only whether the next letter is safe. It can lead into a state from which every path soon hits a word.

**Before a greedy choice, know how far each state can still go.**
