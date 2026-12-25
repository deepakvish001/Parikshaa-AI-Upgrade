## Problem

**Prove who is best and second best within n - 1 + D - 1 contests.**

```text
Input   Output
3 0     proved
0 0 2
```

Two new contests crown cracker 3, who then has victims 4, 5 and one of 1 and 2. Two more contests find the best victim, 4 in all.

## Understand The Problem

- Every cracker except the champion must lose once, so n - 1 new contests are needed for the champion.
- The second best has lost only to the champion, so it is among the champion's direct victims.
- Old victories already count as direct victims.

> **Note:** The judge may decide results to hurt you, so luck does not help.

## Coming Up With The Solution

### Example 1: a strong record and three new faces

Take heights 3, 0, 0, 0. Match two zeros: the winner gets 1. Match the last zero with that 1: the winner gets 2. Match the 2 with the 3: the winner gets 4, at most. Here D is 4 since 8 + 3 = 11. The champion has at most 4 victims, so 3 more contests finish.

**Why this example?** It shows why the strong record waits until the end.

### Brute force

Let one champion meet everyone in turn. It can end up with all the others as victims, which costs about 2n contests in all, far above n + D.

### Optimal

Give each unbeaten cracker a height, its number of old victories. A contest between heights h1 and h2 leaves one unbeaten whose direct victims are at most max(h1, h2) + 1. To keep the final height small, always join the two smallest heights, as when building a Huffman tree with max plus 1. The result is D, the least possible by the Kraft inequality. Then play off the champion's victims, one contest less than their number.

## Writing The Solution

Read the input, call `topTwo`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:top-two-safecrackers-old-recor-run]]

The time complexity is O((n + D) log n) and the extra space is O(n).

Common mistake: an ordinary knockout that ignores old victories, or forgetting old victims in the playoff.

**When the past is unequal, merge the lightest first so that no one carries too much.**
