## Problem

**How do you act on a tagged union, try a change on a copy, and turn one member into another?**

```text
Input          Output
2 4            15
L 45           80
M 500          20
F 1            100
B 1 10 10 30
F 1
Q 2 9
```

The letter of 45 g becomes a parcel. Its grams stay 45, but the bulk 600 is larger, so the fee is 80.

## Understand The Problem

- `kind` says which member of `u` holds real data.
- `quote` receives a `const` pointer, so it may only look at the item.
- `pack` receives a pointer because it must change the caller's item.

> **Note:** `u.letter.grams` sits on the same bytes as `u.parcel.size.l`.

## Coming Up With The Solution

### Example 1: a letter that grows a box

A letter holds 70 grams. Write the box `5 4 3` into the parcel member: the first field, `l`, lands where the grams were, so reading `letter.grams` now gives 5. Read 70 into a local variable first, then write the box, then `parcel.grams = 70`, then the tag.

**Why this example?** the order of two lines decides whether the weight survives.

### Brute force

Give every item separate fields for all three kinds. It works but wastes memory and hides which fields are real.

### Optimal

`fee` switches on the tag and reads only that member, using `long long` for money. `quote` copies the whole struct with `Item copy = *it`; the union travels with it, so changing the copy is safe. `pack` returns at once unless the tag is `LETTER`, saves the grams, writes the parcel and sets the tag last.

## Writing The Solution

Read the input, call `fee`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(n).

Common mistake: casting away `const` to change the item inside `quote`, which also changes every later answer.

**Tag first for reading, saved values first for switching.**
