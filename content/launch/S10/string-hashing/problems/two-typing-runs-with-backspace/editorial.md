## Problem

**For two parts of a key log, find how long the common start of their texts is.**

```text
Input     Output
7 3       2
cart--t   1
1 3 1 7   0
3 7 7 7
5 7 1 2
```

In sample 1 the first query compares `car` with `cat`, so the answer is 2.

## Understand The Problem

- A run starts with an empty text, whatever was typed before it.
- Backspace on an empty text does nothing.
- Only the letters that survive until key `r` count.

> **Note:** Type the full log once on one screen. The run behaves the same way, except that it never touches the letters that were below its lowest point.

## Coming Up With The Solution

### Example 1: a run that goes below its own start

Take the keys `pq-rs` and the run `(3, 5)`. The screen height before key 3 is 2, after it 1, then 2, then 3. The lowest is 1, so the run keeps the letters above height 1: `rs`.

**Why this example?** Using the height before the run, which is 2, would lose the letter `r`.

### Brute force

Press the keys of both runs for every query. That is up to 2 · 10^5 presses a query, about 6 billion in all.

### Optimal

Let `m` be the lowest screen height between time `l - 1` and time `r`; a sparse table gives it at once. The run text is the screen at time `r` above height `m`. Give every screen state a prefix hash. The state of height `d` under the screen at time `r` is the last state of height `d` up to `r`, found by binary search in the list of times of that height. So any piece of a run has a hash, and the common length can be binary searched.

## Writing The Solution

Read the input, call `commonStarts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-typing-runs-with-backspace-run]]

The time complexity is O(n log n + q log² n) and the extra space is O(n log n).

Common mistake: taking the first state of height `d`. A later backspace and new letter replace it.

**Every version of a stack shares its lower part with older versions, so one hash per version is enough.**
