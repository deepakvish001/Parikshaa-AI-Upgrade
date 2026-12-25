## Problem

**Say whether a pyramid can be completed from the given bottom row.**

```text
Input   Output
ABCA    YES
6
ABD
BCE
CAB
DEA
EBC
ACD
```

Above ABCA each pair has one rule, giving DEB. Above DEB the pairs give A and C. Above AC the rule gives D, a single block.

## Understand The Problem

- A rule is ordered: the pair AB is not the pair BA.
- A pair may offer several colours, and each place chooses on its own.
- Every row is one block shorter than the row below it.

> **Note:** Neighbouring places share a block below, so their choices are linked higher up.

## Coming Up With The Solution

### Example 1: a small row with one choice

Take bottom BAB with rules BAC, BAD, ABE and DEA. The pair BA allows C or D, and AB gives E. The row CE has no rule, so go back and take D. The row DE has a rule, giving A.

**Why this example?** The first choice looks fine and still fails one row higher, so the search must step back.

### Brute force

Build the whole set of possible rows for each level. It is correct, but with many choices the sets grow very large, and the time is spent even when the first path would have won.

### Optimal

Search depth first. Build the row above block by block, and when it is full, recurse on it. If nothing above a row reaches the top, that will be true every time the row appears, so store it in a set of failed rows. Each row is then explored at most once.

## Writing The Solution

Read the input, call `canTop`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-mela-clay-block-pyrami-run]]

The time complexity is O(5^(2n)) in the worst case, far less in practice and the extra space is O(5^n).

Common mistake: tracking a set of colours for every place separately. It mixes choices that cannot happen together and says YES too often.

**Remember what failed, not only what worked.**
