## Problem

**Find the fewest letters to cross out so that both boards read the same.**

```text
Input   Output
abc     2
acb
```

The boards are abc and acb. The longest thing both can keep has 2 letters, for example ab. Each board has 3 letters, so each loses 1, and the total is 2.

## Understand The Problem

- Only removing is allowed, never changing or moving a letter.
- The count is over both boards together.
- Equal boards need 0 removals.

> **Note:** Crossing out the least is the same as keeping the most.

## Coming Up With The Solution

### Example 1: two short boards

Take `gobi` and `bhindi`. Letters that appear on both in the same order are few: `bi` is one choice, since b comes before i on both. No choice of 3 letters works. So 2 letters stay on each board. The first board loses 4 - 2 = 2 and the second loses 6 - 2 = 4, a total of 6.

**Why this example?** The boards have different lengths, so you can see that each one loses its own number of letters.

### Brute force

Try every subset of letters of the first board and test it against the second. With 1500 letters there are far too many subsets.

### Optimal

Let a table cell hold the most letters that the first `i` letters of `a` and the first `j` letters of `b` can both keep. If the two last letters match, add 1 to the cell up and to the left. If not, take the better of the cell above and the cell on the left. Each row needs only the row before it. The answer is `n + m - 2 * L`.

## Writing The Solution

Read the input, call `crossOuts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-stall-lists-cross-out-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: taking each letter at its first place on the other board. One early match can block many later ones.

**Fewest removals to make two strings equal means keeping their longest common part.**
