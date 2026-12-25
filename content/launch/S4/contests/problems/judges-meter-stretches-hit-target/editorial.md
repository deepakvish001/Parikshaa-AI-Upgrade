## Problem

**Count the stretches whose meter value, starting from 0, is exactly T.**

```text
Input     Output
4 2       3
3 5 2 4
```

A single judge gives his own mark, so mark 2 alone counts. Two judges give second minus first: 5 - 3 and 4 - 2 are both 2. That makes 3 stretches.

## Understand The Problem

- The meter value of marks x, y, z is z - y + x: the signs take turns, with plus on the last mark.
- A stretch is fixed by its first and last judge.
- There are about n²/2 stretches, too many to try one by one, and the count can pass 32 bits.

> **Note:** One meter over the whole row holds the information about every stretch.

## Coming Up With The Solution

### Example 1: one odd and one even length

Marks 4, 1, 6 with T = 3. The whole-row meter is q = 4, -3, 9 and q = 0 before anyone. Stretch of judges 2..3 has even length: q[3] - q[1] = 9 - 4 = 5. Stretch of judges 1..3 has odd length: q[3] + q[0] = 9. The single judge 2 gives q[2] + q[1] = 1.

**Why this example?** It shows both formulas on the same three marks.

### Brute force

Start at every judge and run the meter to the right. This is about 5 billion steps for 100000 judges.

### Optimal

Let q[i] be the meter over judges 1 to i, so q[i] = a[i] - q[i-1]. The meter of stretch l..r keeps the same signs as q[r] for those judges. What remains of the earlier judges is q[l-1], removed with a sign that depends on the length: the value is q[r] - q[l-1] if the length is even and q[r] + q[l-1] if it is odd. Walk r from left to right with two maps of earlier q values, split by the parity of their place. In the map of the same parity as r count q[r] - T, in the other count T - q[r]. Start with q = 0 in the even map.

## Writing The Solution

Read the input, call `countStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:judges-meter-stretches-hit-tar-run]]

The time complexity is O(n) expected and the extra space is O(n).

Common mistake: using one map for both signs, which mixes stretches of odd and even length.

**When signs take turns, keep the prefix values apart by parity.**
