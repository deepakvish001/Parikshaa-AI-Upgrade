## Problem

**After the crossings, find the top player and the total.**

```text
Input         Output
5             meena 6
add ravi 4
add meena 6
add ravi 5
cross
add ravi 2
```

ravi 4, meena 6 and ravi 5 are written, then ravi 5 is crossed out, then ravi 2 is written. Both players have 6, and meena comes first in the alphabet.

## Understand The Problem

- `cross` cancels the latest line that still stands, whoever it belongs to.
- A `cross` on an empty sheet is ignored.
- Only the total of a player matters, not the number of lines.

> **Note:** Two crosses in a row go back two lines, one after the other.

## Coming Up With The Solution

### Example 1: two crosses in a row

Write anu 3, bob 5, anu 4. One cross removes anu 4. A second cross removes bob 5. Only anu 3 is left, so the answer is anu 3.

**Why this example?** The second cross must reach further back, past the line already crossed out.

### Brute force

For each `add`, scan the later instructions to see whether a cross reaches it. With 50000 instructions that can be more than a billion steps.

### Optimal

The latest line that stands is the top of a stack. Push on `add`, pop on `cross` if the stack is not empty. When all instructions are done, add the points of the remaining lines by name in a map. Walk over the map and keep the largest total, and the smaller name when totals are equal. Totals can reach 5·10^10, so use a 64-bit type.

## Writing The Solution

Read the input, call `bestScorer`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:scorer-crosses-out-basket-line-run]]

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: keeping the totals while reading, and then having no record of which line to take back.

**When the latest thing must be undone, use a stack.**
