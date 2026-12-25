## Problem

**For each part of tonight's message, find the longest run of letters in it that occurs at least k times in the logbook.**

```text
Input   Output
abcab   2
cabca   1
2 3     0
1 5
4 5
1 1
```

In "abcab" only "a", "b" and "ab" occur twice. The message "cabca" holds "ab". The part "ca" holds only "a", and "c" occurs once.

## Understand The Problem

- `s` is the logbook and `t` is tonight's message.
- A question limits the phrase to positions `l..r` of `t`, not of `s`.
- Appearances in `s` may overlap.

> **Note:** The count is taken in the whole logbook. Only the phrase's place in `t` is limited by the question.

## Coming Up With The Solution

### Example 1: a rare match with a common tail

Take s = "xyzyz" and k = 2. Reading t = "xyz", the longest match at the third letter is "xyz", which occurs once. Its suffix "yz" occurs twice, so the trusted length there is 2. For the part 3..3 only "z" fits, so the answer is 1.

**Why this example?** It shows both cuts: the count cuts the match, and the left edge of the question cuts it again.

### Brute force

Try every length and every start in the part, and count each phrase in the logbook. With parts of 100000 letters this is hopeless.

### Optimal

Build the suffix automaton of the logbook and add up counts along suffix links. All phrases of one state occur equally often, and links only raise the count. So for each state store the nearest ancestor with count at least k, itself included. While reading t, the trusted length at position i is the matched length if the state is good, else the length of that ancestor. The start i - length + 1 never moves left, because a trusted phrase stays trusted when its last letter is removed. So for a question, binary search the first end whose start is at least l. Ends before it give at most the distance from l. Ends after it need a range maximum, from a sparse table.

## Writing The Solution

Read the input, call `longestTrusted`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:old-logbook-trusted-stretch-to-run]]

The time complexity is O((|s| + |t|) · 26 + |t| log |t| + q log |t|) and the extra space is O(|s| · 26 + |t| log |t|).

Common mistake: taking the range maximum over the whole part and forgetting that a phrase may start before l.

**Match once for all questions, then repair only the left edge.**
