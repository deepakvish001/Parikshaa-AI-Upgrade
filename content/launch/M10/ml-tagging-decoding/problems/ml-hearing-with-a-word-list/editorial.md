## Problem

**Find the text whose living paths weigh the most together, keeping only a few texts after each frame.**

```text
Input                     Output
1                         -0.579797 1 1
2 3 4 0
0.00 0.00 0.00
0.00 0.00 0.00
0.00 0.00 0.00
-0.6931 -0.9163 -2.3026
-0.6931 -0.9163 -2.3026
```

No path of text 1 beats "0 0" alone, but its three paths together reach 0.56 against 0.25.

## Understand The Problem

- Merging runs comes first and removing silences second.
- The bonus depends on the text only, so all paths of one text share it.
- A dropped text takes its paths with it. The same text may be born again from a kept one, with new paths only.

> **Note:** Taking the best symbol of every frame gives the best path. It is fast, but it answers another question.

## Coming Up With The Solution

### Example 1: a twin

Text 1 holds 0.3 in paths ending in silence and 0.2 in paths ending in 1. The next frame gives sound 1 the chance 0.5. The 0.2 stays in text 1 as 0.1. The 0.3 makes text 1 1 with 0.15. With one sum of 0.5 we could not split them.

**Why this example?** The same sound has two meanings, and only the silence before it tells which.

### Brute force

Keeping all paths grows by a factor of K each frame. With 30 symbols it ends after five or six frames.

### Optimal

The future of a path depends on its text and on whether it ends in silence. So two sums stand for all its paths. Silence sends both sums to the first one. Holding the last sound keeps the second. A new sound takes both, or only the first when it equals the last sound, and earns its pair bonus once. Children that meet in one text are added, then the best few stay.

## Writing The Solution

Read the input, call `hear`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T · beam · K) and the extra space is O(beam · K).

Common mistake: Overwriting a text that is both kept and newly grown from its shorter text. Both groups of paths are real.

**Rank texts, not paths, and remember how each text ends.**
