## Problem

**Find the drum of the m-th beat of level k without building the pattern.**

```text
Input   Output
1       1
5 14
```

Beat 14 of level 5 lies after the middle beat 9, so it is beat 6 of level 4. That is after the middle beat 5, so it is beat 2 of level 3. It is in the backwards half, so it is beat 1 of level 2, which is drum 1.

## Understand The Problem

- A pattern of level `k` has `2^(k-1)` beats, so level 60 is far too long to store.
- The new drum `k` sits at position `2^(k-2) + 1`.
- The part after it is level `k - 1` from its second beat on.

> **Note:** Positions need 64 bits. Use `long long` or `long`, and `BigInt` in JavaScript.

## Coming Up With The Solution

### Example 1: beat 2 of level 4

Level 4 has 8 beats and half is 4. Beat 2 is in the first half, which is level 3 backwards, so it is beat `4 + 1 - 2 = 3` of level 3. In level 3 half is 2, and beat 3 is the middle, so the drum is 3.

**Why this example?** It turns the position around for the backwards half and then stops at a middle beat.

### Brute force

Build each pattern from the one before and read position m. Level 60 would need more memory than any computer has.

### Optimal

Look at where beat m falls. In the first `half = 2^(k-2)` beats the pattern is level `k - 1` backwards, so beat m is beat `half + 1 - m` of level `k - 1`. At `half + 1` it is drum `k`. Otherwise it is in the copy: the copy starts after position `half + 1` with the second beat of level `k - 1`, so beat m is beat `m - half` there. Each step lowers k by one, so at most 60 calls answer a question.

## Writing The Solution

Read the input, call `beat`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:festival-drum-pattern-find-one-run]]

The time complexity is O(t · k) and the extra space is O(k).

Common mistake: Keeping `m` unchanged in the first half. That half is played backwards, so the position must be turned around.

**To find one item of a self-similar sequence, follow only the part that holds it.**
