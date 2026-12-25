## Problem

**How do you sort and search arrays that hold pointers, ignoring the case of letters?**

```text
Input             Output
4 3 3             2 4 3 1
pune 2            agra Pune Surat
Agra 1            2 2 3
PUNE 5            3 0 0
goa 7             -1
Pune agra Surat
pune SURAT goa
```

In sample 1 both spellings of Pune are one town, so its two parcels stand together, the higher priority first. The register has Pune at position 2.

## Understand The Problem

- The arrays hold pointers; the parcels and the names stay where they are.
- Only case is ignored, not length: `ab` comes before `abc`.
- The key given to `bsearch` must look like an element of the register.

> **Note:** the comparator sees the address of an element, never the element itself.

## Coming Up With The Solution

### Example 1: sorting three names

Take the array of pointers to "Ooty", "erode" and "Karur". `qsort` calls the comparator with the addresses of two slots. Casting to `const char * const *` and taking one `*` gives the words. Ignoring case, erode comes before karur and karur before ooty, so the three pointers are rearranged while the letters in memory do not move.

**Why this example?** only the slots of the array changed, which is why the extra `*` is needed.

### Brute force

Compare the asked town with every name of the register. With 30000 names and 30000 questions that is up to nine hundred million word comparisons.

### Optimal

Write `cmpText` once with `tolower` on `unsigned char`. In `cmpBeat` and `cmpParcel` cast the arguments to the type of a slot address and dereference once. For `beatOf`, pass `&town` as the key, so that the same `cmpBeat` works, and subtract the array from the result to get the position.

## Writing The Solution

Read the input, call `cmpParcel`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + m) log(n + m) + q log m) and the extra space is O(n + m).

Common mistake: casting the argument of the comparator straight to `const char *`; the bytes of the pointer are then read as letters.

**Ask what one element is; the comparator gets a pointer to exactly that.**
