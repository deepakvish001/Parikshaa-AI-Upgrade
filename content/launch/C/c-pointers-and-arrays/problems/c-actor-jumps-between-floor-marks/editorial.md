## Problem

**How do you move a pointer along a row without ever letting it leave the row?**

```text
Input       Output
5 3         3 1
0 0 0 0 0   4 1
2 1 -3      1 1
```

The jumps 2, 1 and -3 all stay inside five marks, so the actor visits 3, 4 and 1, each for the first time.

## Understand The Problem

- The first output number counts marks from 1.
- The second is the count after this call added 1 to it.
- An ignored jump still adds 1 where the actor stands.

> **Note:** `d` can be a billion, far longer than the row.

## Coming Up With The Solution

### Example 1: a jump that is too long

Take four marks with the actor on mark 3, so `at - first` is 2. A jump of 2 asks for index 4, but the last index is 3. The test `d >= n - i` is `2 >= 2`, so the pointer stays. A jump of -2 asks for index 0: `d < -i` is `-2 < -2`, false, so the actor moves to mark 1.

**Why this example?** both ends are tried, one just outside and one just inside.

### Brute force

Step the pointer one mark at a time until the jump is used up or an end is met, then undo if needed. A jump of 2 marks is fine, but each long jump costs up to 2000 steps.

### Optimal

Pointers into one array can be subtracted, and the result counts elements, not bytes. So `i = at - first` is the index of the actor. Compare `d` with `-i` and `n - i` without ever adding them to the pointer. Only a jump that passes both tests gives `at + d`. The caller writes through the returned pointer, so the real count changes.

## Writing The Solution

Read the input, call `moveActor`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: computing `at + d` first and checking it afterwards. A pointer far outside the array is already undefined behaviour in C, even if you never read it.

**Check the index first, then move the pointer.**
