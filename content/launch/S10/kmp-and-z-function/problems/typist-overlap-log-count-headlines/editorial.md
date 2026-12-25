## Problem

**Count the strings over K letters whose prefix function is the given log.**

```text
Input       Output
5 3         12
0 0 0 1 2
```

Positions 4 and 5 copy positions 1 and 2. Position 1 has 3 choices, positions 2 and 3 have 2 each, giving 12.

## Understand The Problem

- `p[i]` is the longest proper start of the headline that also ends at position `i`.
- Some logs are impossible and the answer is then 0.
- Only the count is wanted, modulo 1000000007.

> **Note:** A positive value fixes the letter completely, so all freedom sits at the zeros.

## Coming Up With The Solution

### Example 1: a chain of overlaps

Take `aaba` and ask for p = 0 at position 5. The overlap now is 1. Extending it needs the second letter, `a`. Starting a new overlap needs the first letter, also `a`. So only one letter is forbidden, and with 3 keys 2 letters remain.

**Why this example?** Two overlaps of the chain ask for the same letter, so counting overlaps would subtract too much.

### Brute force

Try every pattern of equal and different letters and check its log. This works only for tiny cases.

### Optimal

Rebuild one headline, giving a fresh letter at every zero, and compare its prefix function with the log. Then at a zero the forbidden letters are those that follow the borders of the previous position. A border adds a new letter to the chain exactly when the log is 0 right after its shorter border, so their number F satisfies a one-line recurrence. Multiply K - F over all zeros, and K for the first letter.

## Writing The Solution

Read the input, call `countHeadlines`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:typist-overlap-log-count-headl-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: subtracting the length of the chain. Different borders are often followed by the same letter.

**Along a border chain, a new letter appears only where the prefix function was 0.**
