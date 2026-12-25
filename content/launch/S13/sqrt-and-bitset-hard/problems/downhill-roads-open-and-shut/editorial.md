## Problem

**Roads that all go downhill open and shut; tell each driver whether a way from `u` to `v` is open at the moment he asks.**

```text
Input   Output
4 4 5   YES
1 2     NO
2 3     NO
1 3
3 4
2 1 4
1 4
2 1 4
1 2
2 2 3
```

The first driver uses 1, 3, 4. Then road 4 is shut and nobody reaches crossing 4. Then road 2 is shut and crossing 2 is a dead end. So YES, NO, NO.

## Understand The Problem

- A change matters for all later questions, not for earlier ones.
- Roads go only to larger numbers, so there are no circles.
- The calls are all known, so you may answer them in groups.

> **Note:** The question that costs a search is always almost the same search. That is the waste to remove.

## Coming Up With The Solution

### Example 1: one road with three questions

Roads 1 to 2 and 2 to 3. Questions 0, 1, 2 all ask 1 to 3, and road 2 is shut just before question 1 and opened just before question 2. Its word is 101 in binary. Crossing 1 starts with 111, crossing 2 gets 111, crossing 3 gets 111 AND 101 = 101. So questions 0 and 2 say YES.

**Why this example?** Time became a set of bits, and one AND checks all three moments.

### Brute force

A search for each question walks up to 50000 roads, about 2 billion steps for 40000 questions.

### Optimal

Take 64 questions as one block. Give every road a word of the questions at which it is open; a change flips the bits from the next question on. Sweep the crossings from 1 to `n` once: `reach[b] |= reach[a] & when[road]`. That is `m · q / 64`, near 31 million steps.

## Writing The Solution

Read the input, call `canDrive`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:downhill-roads-open-and-shut-run]]

The time complexity is O(q + (n + m) · q / 64) and the extra space is O(n + m + q).

Common mistake: starting each block with all roads open again and losing the earlier changes.

**When only time differs between searches, put time into the bits.**
