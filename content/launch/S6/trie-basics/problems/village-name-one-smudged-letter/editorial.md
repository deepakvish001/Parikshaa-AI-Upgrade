## Problem

**For each text, count the villages whose first letters differ from it in at most one place.**

```text
Input     Output
5 4       4
rampur    3
ramgarh   1
kampur    0
raipur
sitapur
ramp
kam
sita
zzz
```

`ramp` matches `rampur` fully. `ramgarh`, `kampur` and `raipur` each differ in one letter, so the answer is 4.

## Understand The Problem

- A name shorter than the text never fits.
- Only the first letters of a name are compared, the rest is free.
- Each village is counted once, however it fits.

> **Note:** A village that is one letter off has exactly one position where it leaves the path of the text.

## Coming Up With The Solution

### Example 1: three names and a text of three letters

Names `tal`, `tel` and `bel`, text `tel`. At position 1, try `b`: the rest `el` leads to `bel`, so add 1. At position 2, after `t`, try `a`: the rest `l` leads to `tal`, add 1. The exact path gives `tel`, add 1. The answer is 3.

**Why this example?** Each village is found at a different place, so no village is counted twice.

### Brute force

Compare every text with every name. With 3000 texts and 30000 names of up to 10 letters that is about 900 million letter checks.

### Optimal

Store the names in a trie with a pass count on each node. For a text, walk its exact path. At position `i`, for every child with a letter other than `t[i]`, follow the letters after `i` exactly; if that works, add the count of the last node. At the end add the count of the exact path's node.

## Writing The Solution

Read the input, call `countSmudged`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:village-name-one-smudged-lette-run]]

The time complexity is O(total letters of names + q · L² · 26) and the extra space is O(total letters).

Common mistake: trying the correct letter as a wrong one too, which counts exact matches again and again.

**One allowed mistake means one place to branch.**
