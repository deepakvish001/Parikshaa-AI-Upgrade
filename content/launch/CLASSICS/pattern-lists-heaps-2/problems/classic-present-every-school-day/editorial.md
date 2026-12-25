## Problem

**Find the numbers that appear in all `k` sorted lists, each only once.**

```text
Input       Output
3           2
4 2 5 8 9   5 9
4 1 1 5 9
3 5 7 9
```

Numbers 5 and 9 are in all 3 registers. Numbers 2 and 8 are only in the first one, and 7 only in the third.

## Understand The Problem

- Each register is sorted, so a pointer never has to go back.
- A repeat inside one register does not count as another day.
- One empty register makes the answer empty.

> **Note:** The answer can never be longer than the shortest register.

## Coming Up With The Solution

### Example 1: chasing a target over three short lists

Take `3 6 8`, `6 8 9` and `1 8`. Aim at 3. The second list jumps to 6, so aim at 6. The third list jumps to 8, so aim at 8. The first list moves to 8 and the second moves to 8. All 3 agree, so 8 is the answer.

**Why this example?** The target changes twice before one number survives, which is the whole idea.

### Brute force

Make a set from each register and intersect them one by one, then sort. It works, but it uses extra memory and ignores that the registers are already sorted.

### Optimal

Keep one position for each register and a target. Visit the registers in a circle. In each, move forward while the number is smaller than the target. If the number equals the target, one more register agrees; if it is larger, it becomes the new target with 1 agreement. When `k` agree, save the target and aim at the next integer, which also skips its repeats. Stop as soon as one register ends.

## Writing The Solution

Read the input, call `commonValues`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-present-every-school-d-run]]

The time complexity is O(N + k) and the extra space is O(k).

Common mistake: counting total appearances instead of registers, so three copies on one day look like three days.

**In sorted lists, never move back: push every pointer up to the biggest number seen.**
