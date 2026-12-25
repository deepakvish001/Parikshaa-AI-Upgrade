## Problem

**How do you take every k-th element of a stretch and also count places from its end?**

```text
Input               Output
6 2                 90 1 50
10 20 30 40 50 60   20 2 -1
1 6 2
2 4 5
```

With step 2 over six matches you add places 0, 2 and 4, which is 90. One match comes after place 4. The second from the end is 50. In the next question the stretch has three matches, fewer than 5, so the third number is -1.

## Understand The Problem

- Places are counted inside the stretch, starting from 0.
- The third number counts backwards from `last`.
- `k` may be far larger than the stretch.

> **Note:** an iterator may point at `last`, but never beyond it.

## Coming Up With The Solution

### Example 1: a jump that does not fit

Take the stretch 4, 9, 2, 6 with `k = 3`. `it` starts on 4, and `sum = 4`. Four matches are left, and 4 is more than 3, so jump to 6 and get `sum = 10`. Now only one is left, so stop. Zero matches follow. The third from the end is `*(last - 3)`, which is 9.

**Why this example?** the second jump would leave the vector, and the distance check stops it.

### Brute force

Walk all places and add those where `place % k == 0`. That is up to 1000 places for 2000 questions, about two million steps, which is fine.

### Optimal

A vector has random access iterators, so `it + k`, `it += k` and `last - it` all take one step. Do not write `it + k < last`: forming an iterator past the end is already undefined behaviour. Compare the distance `last - it` with `k` instead. `last - k` is safe once you know that `k <= last - first`. `std::array` returns the three results together.

## Writing The Solution

Read the input, call `jumpReport`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n / k) and the extra space is O(1).

Common mistake: forming the far iterator first and checking afterwards, or being one off when counting from `last`.

**Check the distance, then jump.**
