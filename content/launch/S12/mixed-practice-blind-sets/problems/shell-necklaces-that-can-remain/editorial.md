## Problem

**Count the different strings that can remain after removing equal neighbouring pairs any number of times.**

```text
Input   Output
aabaa   4
```

In aabaa the two pairs of a can each be removed or not, and b has no partner, which gives 4 strings.

## Understand The Problem

- Kept letters stay in their order.
- The letters between two kept letters, and before the first and after the last, must vanish on their own.
- The empty string counts if everything can vanish.

> **Note:** Different sets of removals can leave the same string, so counting removals gives too much.

## Coming Up With The Solution

### Example 1: a hidden pair

In cabbac the pair bb goes first, giving caac, then aa goes, giving cc, then cc goes. The results are cabbac, caac, cc and the empty string: 4.

**Why this example?** It shows that one removal opens the way for the next one, so a block can vanish from the inside out.

### Brute force

Apply every removal in every order and store the strings. The number of strings grows exponentially.

### Optimal

Read s with a stack: pop if the letter equals the top, else push. A block vanishes exactly when the stack is equal before and after it. So give each stack content a number, using a trie. A string w can remain if its letters can be chosen so that every gap starts and ends in the same stack state. Choose each next letter at the earliest such place; this never loses a string, and makes the choice unique. Then, from the right, the count at place i is the sum over letters of the count stored for (state at i, letter), plus 1 if the state at i equals the final state. Each step changes only one stored value, so keep the sum for each state.

## Writing The Solution

Read the input, call `countNecklaces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shell-necklaces-that-can-remai-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: testing a gap by counting letters. In abab every letter is even, yet nothing can be removed.

**With cancelling pairs, the stack state is the whole story of a prefix.**
