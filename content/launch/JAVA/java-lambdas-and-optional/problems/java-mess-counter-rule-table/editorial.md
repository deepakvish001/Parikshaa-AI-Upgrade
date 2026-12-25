## Problem

**How do you pick a two number operation by name, and make a new token only when a student has none?**

```text
Input          Output
4              13
calc add 4 9   1
eat 17         5
calc gap 9 4   2
eat 5          printed 2
```

The two calculations give `13` and `5`. Rolls `17` and `5` are both new, so two tokens are printed.

## Understand The Problem

- `merge` returns a function; it does not calculate anything by itself.
- Asking the supplier has an effect you can see: a token is used up.

> **Note:** a returning student must not use up a token.

## Coming Up With The Solution

### Example 1: a lazy choice

Say the lines are `eat 40`, `eat 40`, `eat 41`. For the first one `old` is `null`, so `next.get()` gives `1`. For the second `old` is `1`, so it is returned and the machine is not touched. For the third the machine gives `2`.

**Why this example?** a method that asks too early would print `3` for the last student.

### Brute force

Use an `if` chain for the calculation inside `main`, and a map with a counter for tokens. It is correct, but the rules cannot be handed to another part of the program.

### Optimal

A `BiFunction` takes two values and returns one, so `Integer::sum` and `Math::max` fit it directly; these are method references. A `Supplier` takes nothing and returns a value when `get()` is called. So `tokenFor` returns `old` at once when it exists, and calls `get()` only after that check.

## Writing The Solution

Read the input, call `merge`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: calling `next.get()` before looking at `old`, for example inside `Objects.requireNonNullElse(old, next.get())`, where the argument is computed first.

**A supplier is a promise of a value: cash it only when you need it.**
