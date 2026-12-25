## Problem

**How do you add up one string of bulbs when the function gets only a pointer and a count?**

```text
Input     Output
2         100
2 40 60   14
2 5 9
```

Both strings have two bulbs. The function adds 40 and 60 for the first and 5 and 9 for the second.

## Understand The Problem

- Each call is for one string, and `count` says where it ends.
- The big array holds other numbers after the string; they must not be added.
- A total can reach 10^12, so it needs `long long`.

> **Note:** an array name passed to a function turns into the address of its first element.

## Coming Up With The Solution

### Example 1: three bulbs and a left-over

Take a string with powers 2, 7 and 1, so `count` is 3. The array behind it goes on with 7777. The loop reads `bulbs[0]`, `bulbs[1]` and `bulbs[2]`, and the total goes 2, 9, 10. When `i` becomes 3 the test `i < count` fails, so 7777 is never read.

**Why this example?** the number right after the string shows what happens when the loop runs one step too far.

### Brute force

Add the numbers one at a time. With at most 20000 bulbs in all this is already fast; the only danger is a wrong length.

### Optimal

In `main` the name `box` is a whole array, and `sizeof box` is the size of all its cells. Once it is passed to `stringTotal`, the parameter is an ordinary pointer. `sizeof bulbs` is then the size of a pointer, the same for every string. So the length travels as a second argument. Loop from 0 while `i < count` and add `bulbs[i]` into a `long long`.

## Writing The Solution

Read the input, call `stringTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: writing `sizeof(bulbs) / sizeof(bulbs[0])` inside the function. It works where the array is declared and fails in the function: it gives 2 on the judge whatever the string's length.

**A pointer knows where an array starts, never where it ends.**
