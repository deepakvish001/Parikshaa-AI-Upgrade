## Problem

**Find the earliest minute at which the ranger can stand at the same camp as the walking herd.**

```text
Input         Output
7 4           1
1 2 3 4 3 6   2
1 5 3         1
1 5 5         -1
7 1 3
2 4 7
```

In question 1 camp `c = 3` is closer to the end camp than the start is, and it is 2 trails from the start, so the answer is 1.

## Understand The Problem

- The herd is at one known camp at every minute, until it leaves at `b`.
- The ranger may wait, so he only has to be there early enough.
- Each question is separate.

> **Note:** He can be at camp `v` at minute `t` exactly when `dist(c, v) ≤ t`.

## Coming Up With The Solution

### Example 1: a line of camps with one side trail

Take camps in a line `1-2-3-4-5`. The herd goes from 1 to 5 and the ranger stands at camp 5. If he waits there, the herd reaches him at minute 4. If he walks towards it, he is at camp 3 at minute 2, exactly when the herd is there. The distance from 1 to 5 is 4, and half of it is 2.

**Why this example?** It shows that the ranger should not simply wait at the nearest camp of the path.

### Brute force

For every question, search the forest from `a` and from `c` and try each camp of the path. This is far too slow for 30000 questions.

### Optimal

Let `m` be the first camp of the path that the ranger reaches from `c`, at distance `d`, and let `m` be `j` trails from `a`. For camp number `i` of the path we need `d + |i - j| ≤ i`. If `d > j` this never holds. If `d ≤ j`, the first good `i` is `(j + d) / 2` rounded up. Now `j + d` is `dist(a, c)`, and `d ≤ j` is the same as `dist(c, b) ≤ dist(a, b)`. So three tree distances answer a question.

## Writing The Solution

Read the input, call `firstMeeting`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ranger-join-moving-elephant-he-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: sending the ranger to `m` and answering `j`, or rounding the half down.

**Write the condition on the path first, and the tree part becomes three distances.**
