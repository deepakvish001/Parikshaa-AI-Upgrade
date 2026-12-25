## Problem

**Shift only the free boxes k times to the right and print the shelf.**

```text
Input                  Output
7 2                    50 20 70 10 30 60 40
10 20 30 40 50 60 70
.#...#.
```

The five free places are 0, 2, 3, 4 and 6. A box two free places further on moves 10 to place 3, and 70 to place 2.

## Understand The Problem

- A shift looks only at free places, so bolted places are invisible to it.
- `k` can be 10^18, so the shifts cannot be done one by one.
- If there is no free place, nothing moves.

> **Note:** After `m` shifts, where `m` is the number of free places, every free box is back. Use `k % m`, not `k % n`.

## Coming Up With The Solution

### Example 1: a shelf with one bolt in the middle

Take numbers 5, 6, 7, 8 with the second box bolted, and k = 1. The free places are 0, 2 and 3 with 5, 7 and 8. One shift sends 5 to place 2, 7 to place 3, and 8 round to place 0. The shelf reads 8, 6, 5, 7.

**Why this example?** The bolted box sits between free ones, so the moving boxes have to jump over it.

### Brute force

Perform one shift at a time by rotating the list of free numbers. With k near 10^18 this never finishes, but it is a fine check for small k.

### Optimal

Collect the free positions in order, say m of them, and copy their numbers. Reduce k to `k % m`. Then write the i-th copied number at free position `(i + k % m) % m`. Each box is written once, so the time is linear. Check for m = 0 before taking a remainder.

## Writing The Solution

Read the input, call `rotateFree`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hostel-shelf-shift-around-fixe-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: Taking `k % n`, or rotating the whole array and then putting the bolted boxes back, which duplicates some numbers.

**When some positions are fixed, work on the list of movable positions, not on the array.**
