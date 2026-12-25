## Problem

**How do you run commands on named lists so that shared and separate arrays behave correctly?**

```text
Input       Output
2 Anu Dev   2
0           3
0           a a 2 Anu Dev
0           b b 3 Anu Dev Om
0           c c 0
2           d d 0
copy b a    e e 0
add b Om
```

In the first sample `b` gets its own array before the add, so only `b` grows.

## Understand The Problem

- A name in the `Map` holds a reference to an array.
- Changing an array is different from giving a name another array.
- The last lines of output show which names are shared.

> **Note:** two names for one array are called aliases.

## Coming Up With The Solution

### Example 1: add after same, then copy

Let `a` hold `[Ravi]`. `same b a` stores that very array under `b`. `add b Sam` pushes into it, so `a` also shows two players. `copy c a` builds a new array with both. Now `add c Lal` changes only `c`, and `a` and `b` still show `Ravi Sam`.

**Why this example?** it has one shared array and one separate copy side by side.

### Brute force

Store the arrays in a list of boxes and let each name hold a box number. It gives the same answers, but it rebuilds by hand what references already do.

### Optimal

Sort the commands into two kinds. `add` and `cut` change an existing array, so use `push` and `splice`, which work in place and are seen by every name. `copy` and `join` must not change their sources, so build new arrays with spread. `same` stores the reference itself. `splice` also returns the removed items as a new array, and it already handles negative and too large starts.

## Writing The Solution

Read the input, call `runCommand`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * 100) and the extra space is O(500).

Common mistake: replacing the array in `add`, which silently ends the sharing.

**Ask whether a line changes the array or only changes what a name points to.**
