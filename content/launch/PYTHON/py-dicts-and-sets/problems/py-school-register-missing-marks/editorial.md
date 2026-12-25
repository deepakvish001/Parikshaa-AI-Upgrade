## Problem

**How do you answer with the marks of a name, or with -1 when the name has no entry?**

```text
Input     Output
2 3       7
asha 42   -1
om 7      42
om        2
ravi
asha
```

`om` and `asha` have entries, so their marks 7 and 42 are printed. `ravi` is not in the register, so -1 is printed, and the register keeps its 2 names.

## Understand The Problem

- A missing name is normal here, not an error.
- Marks of 0 and a missing entry are two different things.

> **Note:** the last line shows whether your function added a name by mistake.

## Coming Up With The Solution

### Example 1: a zero and a stranger

Take `register = {"uma": 0}`. For `uma` the key is there, so `get` hands back its value 0. For `lata` the key is not there, so `get` hands back the second argument, -1. After both calls the dictionary is still `{"uma": 0}`.

**Why this example?** these two questions have answers that a careless test such as `or -1` would mix up.

### Brute force

Loop over all entries with a `for` and compare each name. It gives the right answer, but it reads the whole register for every question, which wastes the main strength of a dictionary.

### Optimal

A dictionary jumps to a key directly. Writing `register[name]` stops the program with `KeyError` when the key is missing. `register.get(name, -1)` returns the value when the key exists and `-1` otherwise, and it never changes the dictionary.

## Writing The Solution

Read the input, call `marks_of`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: writing `register.get(name) or -1`, which turns real marks of 0 into -1.

**Use `get` with a default when a key may be absent.**
