## Problem

**Find every gap p for which the faded marks can be filled so that each mark is the opposite of the one p places before.**

```text
Input    Output
?.?-?.   4
         2 3 5 6
```

In `?.?-?.` the known marks sit 2 and 4 places apart. Gaps 2, 3, 5 and 6 never put a forbidden pair at a multiple.

## Understand The Problem

- `?` can become either mark, but only one of them.
- The places split into chains `i, i+p, i+2p`, and chains do not affect each other.
- The answer lists all good gaps.

> **Note:** In one chain the marks must alternate, so one known mark decides the whole chain.

## Coming Up With The Solution

### Example 1: two marks far apart

Take `.?????.` with gap 3. The two dots are 6 places apart, which is 2 steps. After 2 steps the mark is the same again, so this is fine. With gap 2 they are 3 steps apart, so they should differ, and gap 2 fails.

**Why this example?** It shows that the number of steps between two marks, odd or even, is what matters.

### Brute force

Walk every chain for every gap. On a mostly faded tape that is about 5 billion steps.

### Optimal

A chain is filled correctly exactly when every two known marks in it agree with each other: different if an odd number of steps apart, equal if even. So a gap p is bad exactly when some multiple `k·p` has an equal pair with k odd, or a different pair with k even. Mark the dots and the dashes in two 0/1 arrays. A product of one array with another reversed counts the pairs at every distance. Four products give the equal and the different pairs. Then for each p walk over `p, 2p, 3p`, which costs about n ln n steps in total.

## Writing The Solution

Read the input, call `echoGaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smudged-tape-answering-echo-ga-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: checking only neighbours in a chain. With smudges between them, the conflict is between two marks many steps apart.

**Turn each wildcard rule into forbidden distances, and then let every period visit its own multiples.**
