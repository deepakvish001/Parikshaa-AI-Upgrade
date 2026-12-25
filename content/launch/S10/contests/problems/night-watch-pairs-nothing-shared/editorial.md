## Problem

**Count pairs of scouts whose patrol, tent and school are all different.**

```text
Input   Output
4       4
1 1 1
2 2 2
1 1 3
3 2 4
```

There are 6 pairs. One shares a patrol, two share a tent, none share a school, and one shares both patrol and tent. So the answer is 6 − 3 + 1 = 4.

## Understand The Problem

- A pair is bad if it agrees on at least one of the three fields.
- One bad pair can agree on two or three fields, so it must not be removed twice.
- The values are only labels: patrol 3 and tent 3 have nothing to do with each other.

> **Note:** With 40000 scouts there are about 800 million pairs, too many to visit.

## Coming Up With The Solution

### Example 1: three scouts and a lot of sharing

Take scouts (1,5,5), (1,5,8) and (2,5,8). All 3 pairs share a tent. Start with 3. Subtract 1 for patrol, 3 for tent and 1 for school: −2. Add back 1 for patrol with tent, 0 for patrol with school and 1 for tent with school: 0. No pair agrees on all three, so the answer is 0.

**Why this example?** Every pair is bad here, and two of them are bad in two ways, so the adding back is visible.

### Brute force

Check all pairs. It is correct but needs about 800 million checks.

### Optimal

For a chosen set of fields, put equal values into one group. A group of c scouts gives c(c−1)/2 pairs that agree on the set. Do this for all 8 sets, including the empty one, which gives all pairs. Add the result when the set has an even size and subtract it when the size is odd.

## Writing The Solution

Read the input, call `watchPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:night-watch-pairs-nothing-shar-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: joining the three values into one key with too small a factor, so that different triples look equal.

**To count "shares nothing", count "shares these" for every set and switch the sign with the set size.**
