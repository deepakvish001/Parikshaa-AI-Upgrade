## Problem

**How can the warden count every offered roll on a register that already has names in it?**

```text
Input        Output
2 3          yes 3 1 3
4 9          2 5 3 5
add 5        yes 4 3 4
many 2 6 7
remove 4
```

The old register starts with `4` and `9`. Adding `5` is the first try. The array `6 7` brings two more, so `tries()` is `3`. Removing `4` changes the size but not the tries.

## Understand The Problem

- The new object and `old` must show the same size after every command.
- A try is counted even when the roll is refused.
- `remove` is passed on and never counted.

> **Note:** rolls put in before the wrapping are not tries.

## Coming Up With The Solution

### Example 1: an array with a repeat

Let the old register hold roll `2`. Call `addAll` with `2 3 3`. The wrapper first adds `3` to its counter, then hands the array to the register. Only one `3` goes in, so the result is `1`, the size is `2` and the tries are `3`. `old.size()` is also `2`.

**Why this example?** it separates what was offered from what was accepted.

### Brute force

Keep a second set in your class and copy every change into the old one. It is extra memory, and the two sets can drift apart.

### Optimal

Use composition: `TallyRegister` has a field that refers to the given `Register`, and every method forwards to it. A subclass could not do this job, because it would be a new, empty register and not the old one. It would also be risky: `addAll` calls `add`, so counting in both overridden methods would count twice. The wrapper is outside, so the inner calls never pass through it.

## Writing The Solution

Make one `TallyRegister`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total rolls) and the extra space is O(1) extra.

Common mistake: making a new register and copying the rolls, after which `old` no longer changes.

**To add behaviour to an object you already have, wrap it instead of inheriting.**
