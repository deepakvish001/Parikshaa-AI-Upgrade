## Problem

**Work out how many questions show a change of a given size, for two ways of testing, and what change today's questions can show.**

```text
Input
1
{"points": 5, "pilot": [{"kind": "pest", "old": true, "new": true}, {"kind": "pest", "old": true, "new": true}, {"kind": "pest", "old": false, "new": true}, {"kind": "pest", "old": true, "new": true}, {"kind": "pest", "old": true, "new": true}, {"kind": "pest", "old": true, "new": true}, {"kind": "pest", "old": true, "new": true}, {"kind": "pest", "old": true, "new": true}]}

Output
[{"apart": 1024, "have": 8, "kind": "all", "same": 640, "sees": 45}, {"apart": 1024, "have": 8, "kind": "pest", "same": 640, "sees": 45}]
```

The old version misses one of 8, so p is 0.8 and testing apart needs 1024 questions each. The two differ in one row, and on the same questions 640 are enough. With 8, `sees` is 45.

## Understand The Problem

- `apart` counts questions for one version, so the work is twice that number.
- `same` looks at differing rows in both directions, better and worse.
- Each kind has its own need: a set that is large enough as a whole may show nothing about seeds.

> **Note:** The numbers assume that the pilot looks like real use. They tell the funder a size to plan with, not a promise.

## Coming Up With The Solution

### Example 1: 98 rows, the versions differ on 9

s is 10 / 100. For 5 points, 8 times 0.1 is 0.8, and divided by 0.0025 it is 320. For 10 points it is 80, which the 98 rows already cover. The smallest visible change is 10 points, since 9 points need 99.

**Why this example?** One question more would show 9 points, so the edge is easy to check by hand.

### Brute force

Keep exact fractions and search for the smallest n by doubling and halving. It is right and needs no algebra, only more steps.

### Optimal

Multiply the rule out. With whole counts, `same` is 80000 times the raised count of differing rows over `(m + 2) * points * points`, rounded up, and `apart` is built the same way from passes and fails. Count once for each group, and for `sees` try the points from 1 upwards.

## Writing The Solution

Read the input, call `enough`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: Taking the difference of the two averages for the noise. Ten answers won and ten lost give a difference of 0, yet they are twenty rows of luck.

**First ask what change the set can show at all, and only then read the scores.**
