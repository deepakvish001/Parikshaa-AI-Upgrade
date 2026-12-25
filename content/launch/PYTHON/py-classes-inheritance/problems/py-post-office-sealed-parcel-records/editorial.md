## Problem

**How do you make a record that can be sorted, kept in a set and never changed?**

```text
Input                  Output
5                      new
ADD 3 200 kite glass   new
ADD 3 150 lamp books   lamp kite
ORDER                  more
CMP 1 2                locked 200
SET 1 50
```

Both parcels have day 3, so the weights decide and `lamp` is first. The attempt to set a weight fails.

## Understand The Problem

- The list keeps every arrival; the set keeps one of each equal group.
- A copy made by `replace` is a new object; the old one stays as it was.

> **Note:** the note is carried along but never compared.

## Coming Up With The Solution

### Example 1: the order of the fields

Take `(4, 90, tea)` and `(4, 80, urn)`. The days tie, so the weights are compared and 80 wins, although `tea` comes before `urn` in the alphabet. Add `(4, 80, urn)` again with another note: the three compared fields match, the set does not grow and the first note stays.

**Why this example?** the declaration order of the fields is the sorting rule.

### Brute force

Keep tuples and a dictionary from `(day, weight, code)` to the first note. It gives the answers, but nothing protects a record from being changed, and every user must remember which positions are compared.

### Optimal

Declare `day`, `weight`, `code`, `note` in that order. `order=True` writes `<`, `<=`, `>` and `>=` that compare them as a tuple. `field(compare=False)` leaves `note` out of comparison, equality and hashing. `frozen=True` makes assignment raise `FrozenInstanceError`, which is a kind of `AttributeError`, and with equality it also writes a hash, so sets work.

## Writing The Solution

Make one `Parcel`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n log n) and the extra space is O(n).

Common mistake: declaring `note` as an ordinary field. Then two records that differ only in the note are stored twice.

**In an ordered data class, the field list is the comparison rule.**
