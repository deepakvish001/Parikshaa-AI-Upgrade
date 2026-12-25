## Problem

**Simulate the loader and report the last minute and the order of chutes.**

```text
Input     Output
2 1       5
3 9 8 7   1 2 1 1
1 2
```

Chute 1 cannot be used two minutes in a row, so the loader switches, and waits once.

## Understand The Problem

- Only the front of a chute can be taken, even if a better parcel is behind it.
- A rest of `c` means the gap between two takes from one chute is at least `c + 1` minutes.
- The answer can be near `5·10^13`.

> **Note:** The priority order of all parcels is not the answer, because a parcel can be hidden behind a weak one.

## Coming Up With The Solution

### Example 1: two chutes with a rest of one minute

Take chutes `4 4` and `6` with `c = 1`. Minute 1 takes 6 from chute 2. Minute 2 takes 4 from chute 1. Minute 3 is a wait, as chute 1 is resting and chute 2 is empty. Minute 4 takes the last 4.

**Why this example?** It shows a wait that happens although parcels remain.

### Brute force

Go minute by minute and scan all chutes. With `c = 10^9` the minutes alone are far too many.

### Optimal

Keep a heap of the fronts of ready chutes, ordered by priority and then chute number. After a take, put the chute in a queue with the minute it is ready again. All rests are equal, so the queue is already sorted. Before each take, move ready chutes back to the heap. If the heap is empty, jump to the ready minute at the head of the queue.

## Writing The Solution

Read the input, call `loadingOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:resting-chutes-loading-order-run]]

The time complexity is O(n log q), n is the number of parcels and the extra space is O(n + q).

Common mistake: putting every parcel in the heap at once. A parcel behind the front cannot be taken yet.

**With equal cooldowns, a plain queue brings things back in order, and the clock can jump over empty time.**
