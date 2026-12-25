## Problem

**How do you follow a chain of maybe-missing things and run the fallback only when it is really needed?**

```text
Input           Output
6               ramu
v v1 ramu       TEMP-1
p asha in v1    TEMP-2
g asha          2
g ravi
p asha out v1
g asha
```

Asha has an `in` entry with van `v1`, whose driver is ramu. Ravi has no entry, so slip 1 is printed. Asha's new entry says `out`, the filter drops it, and slip 2 is printed.

## Understand The Problem

- Five things can be missing, and each of them leads to a slip.
- Printing a slip changes the numbering, so calling it without need is visible.

> **Note:** `map` with a function that returns `null` gives an empty `Optional`, not an error.

## Coming Up With The Solution

### Example 1: a van without a driver

Entry of Meena: `in`, van `v3`. Van `v3` is set with driver `-`. `find` gives Meena, the filter keeps her, `map` gives `v3`, the next `map` gives the van, and `map(Van::driver)` gets `null`, so the chain is empty and a slip is printed.

**Why this example?** the last link was the missing one.

### Brute force

Keep entries in an `ArrayList`, remove the old entry on each sign and search by walking. With 45000 commands this is hundreds of millions of name comparisons.

### Optimal

Store the latest entry per name in a `HashMap`. Wrap the lookup with `Optional.ofNullable`. Then `filter(Person::in)`, `map(Person::van)`, `map(vans::get)`, `map(Van::driver)`, and `orElseGet(slip)`. An empty `Optional` passes through the steps untouched, so no `null` check is needed. `orElseGet` calls the supplier only at the end of an empty chain.

## Writing The Solution

Make one `Register`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: `orElse(slip.get())`, which prints a slip at every gate arrival because Java works out arguments before the call.

**Pass the recipe, not the ready value, when making the fallback costs or changes something.**
