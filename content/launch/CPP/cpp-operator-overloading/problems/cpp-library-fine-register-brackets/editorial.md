## Problem

**Which class gives `[]` that can write a fine and also `[]` that only reads it?**

```text
Input         Output
5             35
add asha 20   2
add ravi 5    2
add asha 15
look asha
size
```

`asha` is added with `20` and raised to `35` by a second `add`; `ravi` is added with `5`. So the look prints `35`, the size is `2`, and the last line repeats the size.

## Understand The Problem

- Every read in the program goes through a `const` reference, so it must use the const operator.
- A write to a new name creates it, even when the amount written is `0`.
- A `copy` creates only the target name, never the source.

> **Note:** the compiler chooses between the two operators by whether the object is const, not by whether you assign.

## Coming Up With The Solution

### Example 1: a name that is only looked at

Start empty. `look om` uses the const operator, finds nothing and prints `0`; the size stays `0`. `add om 3` uses the other operator: `om` is inserted with `0`, a reference to that number comes back, and `+= 3` changes the number inside the map. Now `look om` prints `3`.

**Why this example?** the same brackets did two different jobs, and only one of them grew the register.

### Brute force

Keep a vector of name and amount pairs and compare names one by one. With about `40000` different names each command walks thousands of entries, more than `10^8` comparisons in all, which is far too slow.

### Optimal

Store a `map<string, int>`. The non-const operator returns `fines[name]`, which inserts a zero for a new name and gives a reference, so `+=` and `=` work on the stored number. The const operator calls `find`, which never inserts, and returns a copy of the amount or `0`. Returning a value there means the caller cannot change the register through a reading.

## Writing The Solution

Make one `FineRegister`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log n) and the extra space is O(n).

Common mistake: using `lower_bound` and forgetting to check the key, so a missing name shows the amount of the next name.

**Give writers a reference and readers a value, and let `const` pick between them.**
