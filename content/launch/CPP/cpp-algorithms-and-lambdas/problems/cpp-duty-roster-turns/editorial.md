## Problem

**How do you turn a list by a very large number of steps and report where the old first item went?**

```text
Input         Output
4 3           22 3
11 22 33 44   44 2
F 1           33 1
B 2           33 44 11 22
F 7
```

One step forward puts 22 on duty and sends 11 to position 3. Two steps back bring 44 to the front, and 22 moves to position 2. Seven steps equal three, because four steps are a full round.

## Understand The Problem

- Position `0` is the doctor on duty.
- `k` needs `long long` and may be zero.
- The returned position is inside the list.

> **Note:** a full round changes nothing, so only `k % n` matters.

## Coming Up With The Solution

### Example 1: five doctors

Take 1, 2, 3, 4, 5 and go 12 steps forward. 12 % 5 is 2, so the item at position 2 becomes first: 3, 4, 5, 1, 2. Doctor 1 is now at position 3. Then go 1 step back: the middle is one before the end, giving 2, 3, 4, 5, 1, and doctor 3 moves to position 1.

**Why this example?** one turn uses a remainder, and the other counts from the end.

### Brute force

Move one doctor per step. With `k` up to 10^18 this never finishes.

### Optimal

Take `s = k % n`. For a forward turn call `rotate` with middle `begin() + s`; for a backward turn use `end() - s`. `rotate` returns the new place of the old first item. Forward with `s = 0` has middle equal to first, and then the returned iterator is `end()`, position `n`; take it modulo `n` to get 0. Backward with `s = 0` has middle equal to last and returns `begin()`, which is already right.

## Writing The Solution

Read the input, call `turnForward`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(1).

Common mistake: trusting the returned position after a forward turn of a full round: it points past the last doctor.

**Reduce first, rotate once, and mind the case that moves nothing.**
