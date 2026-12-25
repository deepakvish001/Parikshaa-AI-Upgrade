## Problem

**How do you find the record with a given id in a sorted array of structs with bsearch?**

```text
Input   Output
3 2     40 2
18 40   none
7 25
45 90
18
50
```

After sorting, the ids are 7, 18, 45. The search for 18 returns the second element; 50 is not there, so NULL comes back.

## Understand The Problem

- The key is just an `int`, the elements are whole structs.
- The comparator's first argument is always the key.
- The place is the returned pointer minus the start of the array, plus one.

> **Note:** check for NULL before using the pointer.

## Coming Up With The Solution

### Example 1: keys on both ends

Take ids -2100000000, 0 and 2100000000 and look for the last one. The middle id 0 is smaller, so the comparator answers 1 and the search goes right. It finds 2100000000 at place 3. Looking for the first, it answers -1 and goes left.

**Why this example?** comparing with a subtraction could send the search the wrong way when the two ids are far apart.

### Brute force

Read the whole array for each query. It costs n times q, which is 100 million steps here, and ignores that the array is sorted.

### Optimal

Write `cmp(key, elem)`: read the int from `key`, read the struct from `elem`, and return `(k > p->id) - (k < p->id)`. Call `bsearch` with the address of `id`, the array, its length, the size of one element and `cmp`. It needs about 14 comparisons for 10000 players and returns the element's address or NULL.

## Writing The Solution

Read the input, call `findPlayer`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: treating the key as a `struct Player *`, or writing the arguments in the other order.

**In bsearch the key comes first.**
