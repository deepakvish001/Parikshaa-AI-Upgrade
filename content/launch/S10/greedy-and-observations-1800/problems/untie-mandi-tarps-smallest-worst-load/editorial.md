## Problem

**Choose the closing order so that the heaviest load of a single owner is as small as possible.**

```text
Input   Output
3 3     11
1 2 3
1 2 4
2 3 5
1 3 6
```

Stall 3 starts with 14 and stalls 1 and 2 with 11, so someone carries at least 11, and closing stall 1 first reaches exactly 11.

## Understand The Problem

- A stall's load is its vegetables plus the sheets still tied to it.
- Once a sheet is carried away, it no longer counts for the other end.
- Every sheet is carried exactly once.

> **Note:** A load can only fall as other stalls close. This one fact drives the whole proof.

## Coming Up With The Solution

### Example 1: one hub and two friends

Stalls have 0, 0 and 0 kilos. Sheets 1-2 weigh 8 and 1-3 weigh 8. Stall 1 starts at 16, the others at 8. Close stall 2 (load 8). Stall 1 falls to 8. Close 1 (load 8), then 3 (load 0). The answer is 8, not 16.

**Why this example?** It shows that the stall with the big load should wait until its neighbours leave.

### Brute force

Try every order and compute all loads. That is 20000 factorial orders, which can never finish.

### Optimal

Close the stall with the smallest current load, then lower the loads of its neighbours. Suppose this process first reaches its largest value `L` when some set of stalls is still open. All of them have load at least `L` among themselves. In any order, one of them closes first and carries at least that much, so nothing beats `L`. Use a min heap, push a new pair whenever a load falls, and skip stalls that are already closed.

## Writing The Solution

Read the input, call `worstLoad`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:untie-mandi-tarps-smallest-wor-run]]

The time complexity is O((n + m) log(n + m)) and the extra space is O(n + m).

Common mistake: sorting the stalls once by their starting loads. Loads change after every closing, so the order must be rebuilt as you go.

**When removing one thing only helps the others, remove the cheapest one first.**
