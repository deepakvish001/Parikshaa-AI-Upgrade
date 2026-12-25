## Problem

**After every new letter, count the different phrases that both stations have sent.**

```text
Input   Output
6       0
1 a     0
1 b     1
2 b     2
2 a     3
1 a     4
2 b
```

After the third event both texts contain `b`, so the count is 1. After the last event `aba` and `bab` share `a`, `b`, `ab` and `ba`, so the count is 4.

## Understand The Problem

- The two texts grow independently, and events are mixed.
- A phrase counts once, no matter how often it was sent.
- The answer never goes down.

> **Note:** A phrase must lie inside one station's text.

## Coming Up With The Solution

### Example 1: the second station catches up

Station 1 sends `c`, `a`, `t`. Then station 2 sends `a`: the count is 1. Station 2 sends `t`: now `t` and `at` are new shared phrases, so the count is 3.

**Why this example?** One letter can add several phrases at once, namely several suffixes of that station's text.

### Brute force

Keep a set of all phrases for each station. A text of length 40000 has about 800 million phrases, so memory and time both fail.

### Optimal

Build one suffix automaton for both texts and keep a last state for each. When a transition already exists, reuse its target if its length fits, otherwise clone it. A state holds `len - len[link]` phrases that were all sent by the same stations. After letter `c` of station `x`, the new phrases heard from `x` are the suffixes of its text, which are the states on the link path. If a state has the mark of `x`, all states above it have it too, so we stop there. Each state gets each mark once, so the total work is linear. A clone takes the marks of the state it splits, and the split does not change the total.

## Writing The Solution

Read the input, call `sharedCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-stations-shared-morse-phra-run]]

The time complexity is O(26 · q) and the extra space is O(26 · q).

Common mistake: forgetting the marks when cloning. The same phrases are then counted a second time.

**Marks that are closed upward in the link tree can be added by walking up until you meet one.**
