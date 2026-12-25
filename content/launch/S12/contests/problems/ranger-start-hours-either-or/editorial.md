## Problem

**Obey every either-or note about start hours, keeping the latest start as early as possible.**

```text
Input           Output
3 4             4
1 >= 5 2 >= 4
1 <= 0 1 <= 0
2 <= 3 3 >= 1
3 <= 2 2 >= 9
```

Ranger 1 is fixed at 0, which pushes ranger 2 to 4, so the answer is 4.

## Understand The Problem

- Hours are whole numbers from 0.
- A note needs only one half to be true.
- `-1` means no choice of hours works.

> **Note:** Only the written hours can change the truth of a half.

## Coming Up With The Solution

### Example 1: a choice that ripples

Take notes "ranger 1 at 2 or later, or ranger 2 at 5 or later" and "ranger 1 at 1 or earlier, or the same". Ranger 1 stays early, so ranger 2 must take 5, and the latest hour is 5.

**Why this example?** A half that looks free can be taken away by another note.

### Brute force

Try every hour for every ranger. With 20000 rangers this is far out of reach.

### Optimal

For each ranger list the cuts where a half changes: `p` for "p or later", `p + 1` for "p or earlier". Let one variable say the ranger starts at the cut or later. A larger cut implies the smaller one. Each note is an OR of two literals, so the whole thing is 2-SAT. For a limit `T`, set every variable with a cut above `T` to false. The notes are possible when no variable shares a strongly connected component with its opposite. Feasibility only grows with `T`, so binary search over 0 and the cuts.

## Writing The Solution

Read the input, call `latestStart`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ranger-start-hours-either-or-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: forgetting the arrows between two cuts of the same ranger.

**Threshold facts turn small-or-large rules on integers into 2-SAT.**
