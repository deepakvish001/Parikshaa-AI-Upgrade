## Problem

**How do you make a new timetable with one stop renamed, keeping old versions intact and sharing what did not change?**

```text
Input           Output
2               same 2
7 2 gate lake   7: gate lake
9 1 fort        9: fort
1               7: gate lake
0 1 2 lake      9: fort
```

The first sample asks for a name the stop already has, so nothing is built and the old array is returned.

## Understand The Problem

- A version is only an array of references to route objects.
- Writing through any reference is seen by every version that holds it.
- The program checks sharing with `===`.

> **Note:** copying only the changed path is called structural sharing.

## Coming Up With The Solution

### Example 1: one change three levels deep

Take routes `A` and `B`, and rename the first stop of `B`. Make a new `stops` array for `B` and write the name into it. Make a new object for `B` that holds this array. Make a new outer array that holds `A` as before and the new `B`. Three things are new, and `A` with its stops is shared.

**Why this example?** it shows exactly which copies the change needs.

### Brute force

Loop over the routes and push the old object for every route except the changed one, which is rebuilt with a new `stops` array. It has the same result with more lines.

### Optimal

First compare the stop with `name`; if equal, return `routes`. Otherwise spread the `stops` array, set the name, spread the outer array, and put `{ ...routes[r], stops }` at index `r`. A spread copy is shallow, which is exactly what we want for the untouched parts. A deep copy such as `structuredClone` protects the old version too, but then no route is shared.

## Writing The Solution

Read the input, call `changeStop`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * (m + k)) and the extra space is O(q * (m + k)).

Common mistake: copying only the outer array and writing into the shared route.

**Copy the path to the change, share the rest.**
