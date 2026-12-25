## Problem

**How do you collect a score, a depth and a count from boxes nested inside boxes?**

```text
Input                Output
[ 3 [ 4 -1 ] [ ] ]   9 2 1
```

The trunk holds 3 at level 1. The box `[ 4 -1 ]` is at level 2 and gives 8 - 2. The empty box holds no number, so it is the one hollow box. The total is 9.

## Understand The Problem

- A box and the trunk follow the same rules, so one function can handle both.
- A box full of hollow boxes is hollow too, although it is not empty.

> **Note:** whether a box is hollow is known only after all its items are seen.

## Coming Up With The Solution

### Example 1: a box that holds only an empty box

Take `[ 7 [ [ ] ] ]`. The call for the trunk adds 7 and calls itself for the middle box at level 2, which calls itself for the empty box at level 3. The empty call finds nothing and reports one hollow box. The middle call also found no number, so it adds one more. The trunk found the 7. The result is score 7, deepest 3, hollow 2.

**Why this example?** it shows how answers travel back up from the inner calls.

### Brute force

Read the brackets from left to right with a stack of flags, and when a number appears mark every open box. It costs items times level, at most about a million steps here, and works on the text, not on the list.

### Optimal

For every item, either it is a list, and the function calls itself with `level + 1`, or it is a number, and it adds `item * level`. Every call returns its score, deepest level, hollow count and a flag saying whether it saw a number. The parent combines these. Each item is visited once, so the time is `O(items)`, and at most 60 calls wait at once.

## Writing The Solution

Read the input, call `weigh`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(items) and the extra space is O(level).

Common mistake: testing `not box` or `score == 0` for hollow; the first misses boxes of empty boxes and the second calls `[ 5 -5 ]` hollow.

**Let each call return everything its parent needs.**
