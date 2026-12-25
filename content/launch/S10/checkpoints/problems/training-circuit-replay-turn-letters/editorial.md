## Problem

**Say whether flown is the plan started somewhere else, flown forward or backward, and from which checkpoint.**

```text
Input   Output
LLSRS   B 1
RRSLS
```

Forward fails. Backward from checkpoint 1 the swapped letters are R, R, S, L, S in the order 1, 0, 4, 3, 2.

## Understand The Problem

- A forward flight from `k` reads `plan` circularly from `k`.
- A backward flight reads `plan` circularly downwards from `k`, with `L` and `R` swapped.
- Forward answers come first, then the smallest `k`.

> **Note:** Changing only the order is not enough for the backward flight; the turns must be swapped too.

## Coming Up With The Solution

### Example 1: a small loop read both ways

Take `plan = LSSR`. Forward starts give LSSR, SSRL, SRLS and RLSS. Reversing gives RSSL, and swapping turns gives LSSR again. So flying the other way can look exactly like flying forward, and then we must answer F.

**Why this example?** It shows that both directions can fit the same record, so the order of the two searches matters.

### Brute force

Try all n starting checkpoints in both directions and compare letter by letter. With 200000 letters that are almost all alike, this is about 40 billion comparisons.

### Optimal

Every rotation of a string appears inside the string written twice. So search `flown` inside `plan + plan` using the prefix function, and take the first match below `n`. For the backward flight, build the mirrored plan: reverse it and swap `L` with `R`. Search again. A match at position `p` there means the start checkpoint is `n - 1 - p`, so the largest `p` gives the smallest `k`.

## Writing The Solution

Read the input, call `matchCircuit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:training-circuit-replay-turn-l-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: taking the first match in the mirrored text, which gives the largest `k`, or forgetting to swap the turns.

**A rotation is a substring of the doubled string.**
