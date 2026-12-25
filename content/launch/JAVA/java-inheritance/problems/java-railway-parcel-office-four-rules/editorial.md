## Problem

**Which two office classes charge parcels when overloads, overrides, fields and constructor order all matter?**

```text
Input       Output
4           74
v O F 4 2   174
v E F 4 2   144
v E H 4 2   510 510 100 125
z
```

The plain office charges 40 plus 4 for the layers, and 30 more on a `Fragile` slip: 74. The express office runs the same `stamp(Fragile)`, whose inner call reaches the express `stamp(Parcel)`, so it adds 100: 174. The held parcel costs 144. Its seal is 100 because `rate` was not set yet.

## Understand The Problem

- `F` and `H` give the same object; only the variable's type differs.
- `r E x` changes the inherited field, `x x` the express field.
- `seal` is frozen at construction, `header()` answers with today's rate.

> **Note:** casting `f` to `Parcel` does not turn the object into a plain parcel.

## Coming Up With The Solution

### Example 1: a fragile slip at the express office

Weight 2, one layer, slip `F`. The express office has no `stamp(Fragile)` of its own, so the inherited one runs. It calls `stamp` with a `Parcel` argument; the object is express, so the express version runs: `super` gives 20 plus 2, then 2 times 25 is added, and the outer method adds 30. The charge is 102.

**Why this example?** one line used an overload choice and an override choice together.

### Brute force

Keep every charge in a list and add the last `k` for each question. Half the lines stamping and half asking gives about 900 million additions.

### Optimal

Write each method as the rules say and let Java dispatch. Read `rate` with no prefix, so that each class sees its own field. For the register keep prefix sums: entry `i` is the total of the first `i` charges, and the last `k` are the newest entry minus the one `k` places back.

## Writing The Solution

Make one `ExpressOffice`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: giving the express office a price of its own for fragile slips, or assigning `25` to the inherited field.

**Ask three things apart: which signature, whose method body, whose field.**
