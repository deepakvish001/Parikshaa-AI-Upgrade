## Problem

**Join the stands of the sheet with the records of the master list, and ask wherever the join is not certain.**

```text
Input
1
{"export": "Stand;Place;Permit;Valid till;Cycles\n7;Lake gt.;CP-114;31/03/2027;24\n8;old mkt;CP-114;30/06/2027;12\n9;College canteen;CP-105;30/06/2027;10", "master": [{"id": "M1", "place": "Lake Gate", "permit": "CP-114", "allowed": 30}, {"id": "M2", "place": "Old Market", "permit": "CP-141", "allowed": 20}, {"id": "M3", "place": "Law College", "permit": "CP-150", "allowed": 25}]}

Output
{"ask": {"S-009": ["M3"]}, "pairs": {"S-007": "M1", "S-008": "M2"}, "unseen": ["M3"]}
```

In sample 1 stands 7 and 8 both carry `CP-114`. Only stand 7 shares a word with the place of `M1`, so it is the pair. Stand 8 then finds `M2` by its place.

## Understand The Problem

- A permit alone is not enough: it needs one common word as a witness.
- Exactly one partner on both sides, or no pair at all.
- `ask` and `unseen` are results too: they are Meenal's work list.

> **Note:** Ask Meenal once and write her answers down. A list of 5 questions gets an answer; a list of 60 does not.

## Coming Up With The Solution

### Example 1: two gates with one name

Two records are both called Fort Gate, with permits `CP-201` and `CP-202`. A stand at `Fort gt` with `CP-202` fits only the second in pass 1. Another stand at `Fort Gate` has no permit: in pass 2 only the first record is still free, so now it is certain.

**Why this example?** It shows why the passes go from the strongest fact to the weaker one.

### Brute force

For each stand walk over the free records, and for the only one that fits walk over all stands again. With 60 on each side it is quick, but the check of the other side is easily forgotten.

### Optimal

Make one list of all fits in a pass and count each stand and each record in it. Pair the entries where both counts are 1, then take them out and do the next pass with the weaker test. For each stand left over, collect the free records that share the permit or a word and sort them by permit, common words and `id`.

## Writing The Solution

Read the input, call `match_stands`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s · m) and the extra space is O(s · m).

Common mistake: Pairing as soon as something fits. Then the result depends on the order of the rows, and the first of two equal stands takes the record by luck.

**Find all the fits first, and pair only what nobody else could claim.**
