## Problem

**How do you list every k-th seat, starting from the last one, without copying the row?**

```text
Input            Output
2                3 15 13 11
5 2              2 10 7
11 12 13 14 15
4 3
7 8 9 10
```

The row has seats 1 to 5 and k is 2. The usher starts on seat 5, jumps to 3 and then to 1, so the tickets are 15, 13 and 11. Seat numbers below 1 do not exist, so he stops.

## Understand The Problem

- The walk always starts on the last seat, whatever `k` is.
- Seat 1 is included only when `n - 1` is a multiple of `k`.

> **Note:** the order of the two steps matters: first decide where to start, then how far to jump.

## Coming Up With The Solution

### Example 1: eight seats, jumps of three

Take seats holding 1 to 8 and k = 3. The slice starts at index 7, then 4, then 1. The values are 8, 5 and 2. The next index would be -2, which is before the front, so the slice ends. Note that seat 1 is not in the list.

**Why this example?** it shows that the walk need not end on the first seat.

### Brute force

A loop can start at index n - 1, append the value, subtract k and go on while the index is not negative. It gives the right numbers, but it builds a new list, so it is not a view of the array.

### Optimal

NumPy slices are written start:stop:step. A negative step walks backwards, and when start and stop are left empty NumPy chooses the two ends for you. So `seats[::-k]` is the whole answer. A basic slice never copies: it only remembers where to begin and how far to jump, so it takes the same tiny time for any length, and writing into it would change the seats.

## Writing The Solution

Read the input, call `back_seats`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) and the extra space is O(1).

Common mistake: slicing `seats[::k]` first and reversing it afterwards; that walk is counted from the front and picks other seats.

**To walk from the back, put the minus sign on the step and let NumPy find the ends.**
