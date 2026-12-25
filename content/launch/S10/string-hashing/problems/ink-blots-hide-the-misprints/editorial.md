## Problem

**Count the starts where at most k blots of width w hide every difference between the line and the proof.**

```text
Input          Output
12 4 1 2       3 1
newsnxxsnewt
news
```

The line is `news` and there is one blot of width 2. Start 1 needs none, start 5 has two neighbouring differences, and start 9 has one. So the answer is 3 and the first good start is 1.

## Understand The Problem

- A blot covers positions of the line, not chosen letters.
- A blot may cover matching letters too.
- `k` is very small, but `n` and `m` are large.

> **Note:** Only the differences matter, and there are never more than `k` useful jumps before the answer for a start is known.

## Coming Up With The Solution

### Example 1: two differences that need two blots

Take the line `stamp` under the proof letters `xtamx`, with width 3. The first difference is position 1, so a blot covers 1 to 3. The next one is position 5, outside it. With `k = 1` this start fails, and with `k = 2` it is good.

**Why this example?** There are only two wrong letters, but they are too far apart for one blot.

### Brute force

For each start read all `m` letters. With `n = 100000` and `m = 50000` that is about 2.5 billion steps.

### Optimal

The first difference must be covered. A blot that begins exactly there reaches furthest, so it is never worse. Skip `w` positions and look for the next difference. To find it, binary search the longest equal part with hashes of the proof and of the line. If more than `k` blots are needed, the start fails. One start costs `O(k log m)`. A large prime modulus and a random base keep different blocks apart.

## Writing The Solution

Read the input, call `blotMatches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ink-blots-hide-the-misprints-run]]

The time complexity is O(n · k · log m) and the extra space is O(n).

Common mistake: allowing `k · w` wrong letters anywhere. Far apart letters need separate blots.

**When only a few differences are allowed, jump from one to the next.**
