## Problem

**How do you remove by value and by position from a list of integers?**

```text
Input   Output
6       yes
A 7     5
A 1     no
A 5     7
D 1
W 2
D 9
```

Room `1` sits in the list after `7`, so `cancel` removes it. Then position 2 holds `5`, which is washed. Room `9` is absent, so the answer is `no`, and only `7` is left.

## Understand The Problem

- `D` names a room number, a value.
- `W` names a position, counted from 1.
- Only one entry goes each time.

> **Note:** the compiler chooses the method from the type written at the call.

## Coming Up With The Solution

### Example 1: a room number that looks like an index

The list is `5 6 0`. `D 0` must remove the value `0`, giving `5 6`. Writing `bags.remove(room)` with `int room` would remove index 0, the `5`, and give `6 0`. Writing `bags.remove(Integer.valueOf(room))` searches for the value and returns `true`.

**Why this example?** both versions compile and run, so only the output shows the mistake.

### Brute force

Walk the list to find the index you want, then build a new list without it. It is correct and fine for 3000 operations, but it repeats work the list already does.

### Optimal

A `List<Integer>` has `remove(int index)`, which returns the removed number, and `remove(Object o)`, which removes the first equal element and returns a `boolean`. Java does not turn an `int` into an `Integer` while a method taking `int` fits, so box the room yourself for `cancel`. In `wash`, first check `place <= bags.size()`, then `remove(place - 1)`.

## Writing The Solution

Make one `LaundryList`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * q) and the extra space is O(q).

Common mistake: calling `bags.remove(room)` with an `int`, which silently removes the wrong bag.

**An `int` argument means a position; an `Integer` argument means a value.**
