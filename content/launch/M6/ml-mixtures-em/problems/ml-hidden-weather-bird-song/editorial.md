## Problem

**Work out, for each species, the log chance of the night's sounds over all hidden moods, and name the best species.**

```text
Input           Output
2               -1.642478 -1.427116 1
2 2 2 3         impossible -1
0.5000 0.5000
0.9000 0.1000
0.2000 0.8000
0.8000 0.2000
0.3000 0.7000
1.0000 0.0000
0.5000 0.5000
0.5000 0.5000
0.6000 0.4000
0.6000 0.4000
0 -1 1
1 1 2 2
1.0000
1.0000
1.0000 0.0000
0 1
```

Species 0 has totals 0.4 and 0.15 after sound 0. The lost minute mixes them to 0.39 and 0.16. The last minute mixes and multiplies again, and the sum is 0.1935, whose log is -1.642478. Species 1 gives 0.24, so it is the better one.

## Understand The Problem

- A lost minute has a move but no `emit` factor.
- `impossible` means exactly 0, not merely tiny.

> **Note:** Speech, handwriting and gene finders score a sequence in just this way.

## Coming Up With The Solution

### Example 1: a mood that comes back

Two moods never change, each has start 0.5. Mood 0 gives sound 0 with 0.9 and sound 1 never; mood 1 gives them with 0.1 and 0.9. For sounds 0, 0, 1 the totals are 0.45 and 0.05, then 0.405 and 0.005, then 0 and 0.0045. The chance is 0.0045.

**Why this example?** The mood that looked hopeless holds the whole answer.

### Brute force

Listing all mood lists takes `S` to the power `n` steps. Exact whole numbers need few steps, but they grow to 160,000 digits.

### Optimal

Lists that end in the same mood share their future, so one total per mood is enough: mix with `trans`, multiply by `emit`. In logs a product becomes a sum. To add inside a log, take out the largest term $m$: $\log \sum e^{x} = m + \log \sum e^{x - m}$.

## Writing The Solution

Read the input, call `night_scores`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(K n S^2) and the extra space is O(K S^2).

Common mistake: Rescaling the totals to 1 each minute is fine for most models. When moods hardly mix, one share can drop below what a float holds, and a later sound needs that very share.

**One total per mood, kept as a log, sums all the hidden stories.**
