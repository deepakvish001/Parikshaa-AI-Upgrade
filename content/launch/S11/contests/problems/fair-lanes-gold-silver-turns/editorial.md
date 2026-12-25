## Problem

**Order all lanes into a closed walk that changes colour at every step.**

```text
Input   Output
3 4     1 2 3 4
1 2 G
2 3 S
3 2 G
2 1 S
```

Lanes 1, 2, 3, 4 go from stall 1 to 2, to 3, back to 2 and home to 1. The colours are gold, silver, gold, silver, and the last and first differ too.

## Understand The Problem

- Lanes can be walked in both directions.
- The colour rule also holds from the last lane back to the first.
- Stalls without lanes are ignored.

> **Note:** An ordinary Euler walk ignores colours. Here every visit to a stall must use one lane of each colour.

## Coming Up With The Solution

### Example 1: two loops at one stall

Stall 2 has gold lanes to 1 and 3 and silver lanes to 1 and 3. Tie the two lanes to stall 1 together and the two lanes to stall 3 together: two walks. Swap the silver partners at stall 2, and the walk goes 2, 1, 2, 3, 2, one closed walk of four lanes.

**Why this example?** It shows that the first pairing may give several walks and that one swap joins two.

### Brute force

Try lane after lane with backtracking. This is exponential and works only for a handful of lanes.

### Optimal

A closed walk uses two lanes at every visit of a stall, one gold and one silver, so each stall needs equal counts. Tie them in any way: following the ties gives closed walks that alternate. If two different walks have a tie at the same stall, exchange the silver partners of the two ties; the result is one walk, still alternating. Keep the walk of each lane in a DSU and do this at every stall. If more than one walk is left, the lanes are not connected and the answer is -1. Otherwise read the walk by following the ties.

## Writing The Solution

Read the input, call `processionRoute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fair-lanes-gold-silver-turns-run]]

The time complexity is O((n + m) α(m)) and the extra space is O(n + m).

Common mistake: taking an Euler circuit algorithm and picking the colour greedily.

**Build local pairs first, then merge the cycles where they touch.**
