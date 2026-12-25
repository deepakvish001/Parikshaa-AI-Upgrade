## Problem

**Which class lets the level be set like plain data but never lets it leave the tank?**

```text
Input      Output
200 4      50 150 25 1
set 50     200 0 100 2
pour 500   170 30 85 3
free 30    170 30 85 3
fake 7
```

50 litres is 25 percent of 200. Pouring 500 asks for 550, which is cut to 200. `free = 30` means a level of 170, and the write to `percent` is ignored.

## Understand The Problem

- `pour` is `level += v`, which reads with the getter and writes with the setter.
- A set that ends on the same level is not counted in `changes`.

> **Note:** compare after applying the limits, not before.

## Coming Up With The Solution

### Example 1: a tank of ten litres

With `cap` 10, set 4: level 4, free 6, percent 40, changes 1. Set `free` to 1: level 9, changes 2. Pour 5: the sum 14 is cut to 10, changes 3. Pour 1 more: the level stays 10, so changes stays 3.

**Why this example?** the last step asks for a change that the limit cancels.

### Brute force

Keep three fields and update all of them in every method. It fails as soon as someone writes one field directly and the other two stay old.

### Optimal

Keep only the level, in a private field. The `level` setter cuts the value into the range, counts it if it differs, and stores it. `free` is computed, and its setter passes `cap - v` to the `level` setter, so the rules live in one place. `percent` and `changes` have only a getter, so writing to them does nothing here.

## Writing The Solution

Make one `Tank`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: storing `percent` once and forgetting to refresh it, or counting sets that changed nothing.

**Store one truth and compute everything else from it.**
