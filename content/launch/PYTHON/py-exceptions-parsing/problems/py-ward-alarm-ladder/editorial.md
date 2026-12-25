## Problem

**How do you build a family of errors and catch each member with the right clause?**

```text
Input                        Output
5                            desk
raise BedDirtyError          order
raise StockOutError          ok
raise none                   crash ValueError
raise ValueError             yes
is BedDirtyError WardError   ward 2
```

`BedDirtyError` is caught by `except BedError`, giving `desk`. `StockOutError` gives `order`. `ValueError` matches no clause, so the program prints `crash ValueError`. Only the first two are `WardError` objects, so the last line is `ward 2`.

## Understand The Problem

- "Most exact" means the nearest class above the error that has a rule.
- A new subclass needs no new code: it is caught by its parent's clause.
- Errors outside the two families must not be swallowed.

> **Note:** `issubclass(A, A)` is true, so a class counts as its own subclass.

## Coming Up With The Solution

### Example 1: a subclass the function never heard of

The program raises `OxygenError`, a child of `BedError`. The clause for `IsolationFullError` does not match, nor does `BedFullError`. The clause `except BedError` matches, so the answer is `desk`, although the name `OxygenError` appears nowhere in `triage`.

**Why this example?** it shows that inheritance, not the name, decides the match.

### Brute force

Catch everything and look through `type(e).__mro__`, the list of the class and all its parents, for the first name in a table. It works, but it catches errors you did not ask for and must raise them again, and it compares names where Python can compare classes.

### Optimal

Write each class with its parent in brackets and an empty body. In `triage`, order the clauses from deep to general: `IsolationFullError`, `BedFullError`, `BedError`, then `StockOutError`, `MedicineError`, then `WardError`, and `LookupError`. Python picks the first match. No clause for `Exception` is written, so other errors pass through by themselves.

## Writing The Solution

Read the input, call `triage`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: putting `except BedError` first. Every full-bed error then matches it and the lower clauses can never run.

**Specific first, general last, and catch only what you can handle.**
