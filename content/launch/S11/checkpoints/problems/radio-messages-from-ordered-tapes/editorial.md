## Problem

**Count the different strings made of one clip from each tape, in order.**

```text
Input   Output
2       12
ab
ab
```

Both tapes give the clips empty, `a`, `b` and `ab`. After the greedy cut the messages are the empty one, `a`, `aa`, `aab`, `ab`, `aba`, `abab`, `abb`, `b`, `ba`, `bab` and `bb`: 12 in all.

## Understand The Problem

- A clip is a substring of one tape, and it may be empty.
- The tapes are used in their order, each exactly once.
- Equal strings are one message, however they are cut.

> **Note:** Multiplying the clip counts of the tapes counts many messages several times.

## Coming Up With The Solution

### Example 1: two short tapes

Take the tapes `ab` and `a`. From the back: tape 2 gives one message starting with `a`. On tape 1, the clip `a` can stand alone, `ab` can stand alone or be followed by `a`, `a` can be followed by `a`, and `b` can stand alone or be followed by `a`. With the empty message there are 7.

**Why this example?** It shows that `a` alone is found by both tapes, and the greedy cut counts it once.

### Brute force

Keep a set of all messages and join it with every clip of the next tape. The set grows like the product of the clip counts, so it explodes after a few tapes.

### Optimal

Give every message one cut: each tape takes the longest prefix of the rest that it contains. So after a clip x of tape i, the next letter c is never such that xc is on tape i. Clips can be cut anywhere, so the rest is still a message of the later tapes. Process tapes from the last. Let `first[c]` be the number of messages of the later tapes that start with c. In the suffix automaton of tape i, a state is worth 1, plus `first[c]` for every letter c without a transition, plus the worth of every next state. The new `first[c]` is the worth of the state after c. If the tape lacks c, `first[c]` stays.

## Writing The Solution

Read the input, call `countMessages`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:radio-messages-from-ordered-ta-run]]

The time complexity is O(total length · log 26 + k · 26) and the extra space is O(longest tape · 26).

Common mistake: clearing `first[c]` for letters that the tape does not have. The empty clip keeps those messages.

**When many cuts make one string, choose the greedy cut and count only it.**
