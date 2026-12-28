## Problem

**Add up the chances of all frame paths that are read as the given label, and return the log.**

```text
Input                     Output
1                         -0.826614
2 3 1 1
-0.6931 -1.3863 -1.3863
-1.3863 -0.6931 -1.3863
```

The path "0 1" is the heaviest with 0.25, but "1 1" and "1 0" are read the same, so they count too: 0.4375 in all.

## Understand The Problem

- Runs are merged first and silences are removed after that; the order matters.
- Two equal sounds in a row need a silence between them.
- A label with `L` sounds and `r` equal neighbours needs `L + r` frames.

> **Note:** This sum with a minus sign is the loss that trains many speech models: nobody has to mark where each sound begins.

## Coming Up With The Solution

### Example 1: two frames, label 1, all chances equal

Let silence and sound 1 each have chance 0.5 in both frames. The places are silence, 1, silence. After frame 1 they hold 0.5, 0.5, 0. After frame 2: 0.25, (0.5 + 0.5) · 0.5 = 0.5, and 0.5 · 0.5 = 0.25. The last two give 0.75.

**Why this example?** Only the path of two silences is missing from the full 1.

### Brute force

Reading all K^T paths ends at about 10 frames; one second of sound has far more.

### Optimal

Two paths at the same place after the same frame have the same future, so their chances can be added. The row has 2L + 1 places. Each new value collects from at most three old ones and then takes in the frame's log chance. All of it stays in logs with `np.logaddexp`, and a place nobody can reach holds minus infinity.

## Writing The Solution

Read the input, call `label_log_chance`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T · L) and the extra space is O(L).

Common mistake: Allowing the skip between equal sounds. The path `1 1` is then counted for the label 1 1, though it is read as one sound.

**Add the paths that stand at the same place, however different their past is.**
