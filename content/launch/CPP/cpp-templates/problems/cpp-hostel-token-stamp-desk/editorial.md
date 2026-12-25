## Problem

**How can each type of item get its own token numbers without listing the counters by hand?**

```text
Input   Output
4       0 2 1
2       R1 N1 F1
8       2
5 1 0   *R3 N2 lost
9       3 1 0 2 0 0
```

The window takes room token 2, so the room pointer, which shares the `int` queue, gets 3. The name gets its second token, and the null name pointer gets `lost`.

## Understand The Problem

- `double` and `float` show the same letter but are different types.
- A pointer shares the queue of the type it points to.

> **Note:** a null pointer changes no counter at all.

## Coming Up With The Solution

### Example 1: a name, then its pointer

Start with empty queues and stamp a name and a pointer to that name. The name takes token 1 of the string queue and is stamped `N1`. The pointer is not null, so it takes token 2 of the same queue and is stamped `*N2`. The report now shows 2 names.

**Why this example?** the value and the pointer advance one counter.

### Brute force

Keep six integer variables and write the increase in every branch. It works for these calls, but each new combination of items needs more code and one forgotten increase spoils every later number.

### Optimal

A static member of a class template exists once for every type it is used with, so `Desk<T>` is a ready counter for each `T`. A small template gives the letter, with full specialisations for the four named types. A second template stamps one item, and its partial specialisation for `T*` checks for null and then stamps the pointed-to value. A fold over the comma operator visits the pack from left to right. `nameCount` is a fold that adds `1` for each string type.

## Writing The Solution

Make one `Desk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: keeping one counter for all types, or one for all types that print `X`.

**A class template's static data is per type, so let the type choose the counter.**
