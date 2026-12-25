## Problem

**Count the pairs of headlines whose joined text is some string written twice.**

```text
Input     Output
4         2
tea
xteax
dog
ooteaoo
```

`tea` sits in the middle of `xteax` and of `ooteaoo`, with the same letters on both sides. So there are two pairs, and `dog` joins nothing.

## Understand The Problem

- A pair is two different places in the list, even with equal text.
- The joined text must have even length and two equal halves.
- The order inside a pair does not change the answer.

> **Note:** The answer can reach about 5 billion, so use 64-bit.

## Coming Up With The Solution

### Example 1: one long word, two short ones

Take `abcab`, `c` and `bca`. The word `abcab` starts and ends with `ab`, and its middle is `c`. So `abcab` with `c` gives `abcabc`, a stutter. It has no other equal ends, so `bca` stays alone.

**Why this example?** It shows that only the middle left by equal ends can be a partner.

### Brute force

Join every pair and compare the halves. With 100000 headlines this is 5 billion joins.

### Optimal

If the two words have equal length, the join is a stutter only when they are equal. So count equal texts. If `w` is longer than `v`, cut the join `wv` in half. The first half ends inside `w`, and matching the two halves letter by letter shows that `w = B v B`. The join `v w` is then `vB` twice, so order does not matter. So for each word, try every `k` with `2k` less than its length. Compare the first and last `k` letters by hash, then add the number of headlines equal to the middle. All words together give at most half the total length of checks.

## Writing The Solution

Read the input, call `countStutters`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-headlines-that-glue-into-s-run]]

The time complexity is O(total length) and the extra space is O(total length).

Common mistake: cutting the middle out as a new string for each `k`, which copies letters again and again. Take its hash from the prefix hashes.

**Turn "which partner fits" into "what exact text must the partner be", then look it up.**
