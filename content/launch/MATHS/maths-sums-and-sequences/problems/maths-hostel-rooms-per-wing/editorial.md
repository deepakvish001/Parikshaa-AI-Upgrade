## Problem

**Count the rooms when each wing needs its own rooms, and count the empty beds.**

```text
Input     Output
4 4       6 6
9 8 1 0
```

The wing with 9 students needs 3 rooms of 4, the wing with 8 needs 2, the wing with 1 needs 1 and the empty wing needs none. That is 6 rooms and 24 beds for 18 students.

## Understand The Problem

- `a_i` is the number of students of one wing and `k` is the beds in a room.
- A wing with 0 students opens no room.
- The second number counts beds in opened rooms only.

> **Note:** Rounding must be done for each wing on its own. Adding all students first gives too few rooms.

## Coming Up With The Solution

### Example 1: two wings and rooms of three

Take rooms of 3 and wings of 4 and 2 students. The first wing needs 2 rooms and the second needs 1, so 3 rooms. There are 9 beds for 6 students, so 3 are empty. Adding first would give 6 / 3 = 2 rooms, which is wrong.

**Why this example?** It shows that sharing changes the answer, and that both wings leave beds empty.

### Brute force

Open rooms one at a time for each wing. With wings of 10^9 students and rooms of 1 bed this takes 5 * 10^13 steps.

### Optimal

A wing with `x` students needs at least `x / k` rooms, because a room holds `k`. Rooms come whole, so take the ceiling, `(x + k - 1) // k`. That many rooms are also enough. No room is shared between wings, so add the ceilings. Empty beds are `rooms * k` minus all students.

## Writing The Solution

Read the input, call `roomsNeeded`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-hostel-rooms-per-wing-run]]

The time complexity is O(n) and the extra space is O(1) extra.

Common mistake: writing `x // k + 1`. It opens an extra room when `x` is a multiple of `k`, also when `x` is 0.

**Ceiling of a division of whole numbers: add the divisor minus one, then divide.**
