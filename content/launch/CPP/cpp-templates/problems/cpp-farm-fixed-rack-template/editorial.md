## Problem

**How do you write one array class whose element type and size are both chosen by the user of the class?**

```text
Input            Output
8                ok
1 put 2 5        ok
1 put 4 5        2 7
1 best           10
1 sum            no
1 put 7 9        ok
3 put 1 gauri    motigauri gauri
3 trial 0 moti   -
3 get 0
```

Eggs get `5` in slots `2` and `4`; the tie goes to slot `2` and the sum is `10`. Slot `7` is outside `0..6`. The trial joins `moti` and `gauri` in the copy only, so `get 0` prints `-`.

## Understand The Problem

- `N` is fixed for each rack type, so no `new` and no `vector` is needed.
- A slot number may be negative or too large, and then nothing may change.

> **Note:** all slots count in `sum` and `best`, also the ones never filled.

## Coming Up With The Solution

### Example 1: a rack of negative numbers

Take three slots holding `-4`, `-2`, `-2`. `best` starts at slot `0`. Slot `1` is larger, so it moves to `1`. Slot `2` is equal, not larger, so it stays. The sum is `-8`.

**Why this example?** the largest value is negative and it appears twice.

### Brute force

Write `EggRack`, `GrainRack` and `CowRack` with `7`, `100` and `4` typed in every loop. Three copies of five methods, and one wrong number reads past the end.

### Optimal

In `template <class T, int N>` the second parameter is a value, not a type. The member `T items[N]{}` lives inside the object, starts as `T()` and is copied with the object. Every method loops to `N`. `put` and `get` reject `i < 0` and `i >= N` before touching the array, and `best` moves only on a strictly larger value.

## Writing The Solution

Make one `Rack`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * N) and the extra space is O(N).

Common mistake: starting the largest value at `0`, which fails as soon as every slot is negative.

**A size in the angle brackets is known to every method and costs nothing to store.**
