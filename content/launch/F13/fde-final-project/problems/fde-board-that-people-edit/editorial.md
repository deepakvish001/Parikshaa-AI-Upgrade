## Problem

**Bring the sheet to the board so that no work of people is lost, no write is blind, and no stand is closed because of a bad sheet.**

```text
Input
1
{"export": "Stand;Place;Permit;Valid till;Cycles\n7;Lake Gate;CP-114;31/03/2027;24", "master": [{"id": "M1", "place": "Lake Gate", "permit": "CP-114", "allowed": 30}], "sent": {"S-007": {"place": "Lake Gate", "permit": "CP-114", "valid_till": "2027-03-31", "cycles": 20, "allowed": 30, "open": true}}, "cards": {"S-007": {"place": "Lake Gate, north side", "permit": "CP-114", "valid_till": "2027-03-31", "cycles": 20, "allowed": 30, "open": true, "version": 3}}, "trouble": {"S-007": ["late"]}}

Output
{"cards": {"S-007": {"allowed": 30, "cycles": 24, "open": true, "permit": "CP-114", "place": "Lake Gate, north side", "valid_till": "2027-03-31", "version": 4}}, "clash": {}, "closed": [], "failed": [], "held": [], "sent": {"S-007": {"allowed": 30, "cycles": 24, "open": true, "permit": "CP-114", "place": "Lake Gate", "valid_till": "2027-03-31"}}, "writes": 1}
```

In sample 1 somebody changed the place of stand 7 by hand, so only `cycles` is written. The first write has no answer but was saved: the second read shows nothing left to do, so there is one write in all.

## Understand The Problem

- `sent` is the memory of the job. Without it, "different" does not say who changed what.
- `409` and no answer have the same cure: read again, decide again.
- A stand on a bad row is not gone; only its row is bad.

> **Note:** Show Meenal the clashes in the morning, with both values. Two or three a day are normal; fifty mean that a rule is wrong.

## Coming Up With The Solution

### Example 1: one stand, one evening

Last sent 20 cycles, the row says 24, the card says 20: write 24. Just before it arrives a person sets 18, so the answer is `409`. The fresh card says 18, the row 24, last sent 20: all three differ. It is a clash now, the card keeps 18, and `sent` keeps 20.

**Why this example?** Sending the same change again with the new version would have wiped out the 18.

### Brute force

Write the whole thing out for each stand: read, sort the fields, count the writes. It works, but the loop stands there twice, once for rows and once for closing, and the two drift apart.

### Optimal

One helper reads the card, asks a plan what to change, writes, and repeats at most 4 times. The plan for a row compares three values for each field. The plan for a stand that is gone is `open` to `False`. Work out who is gone, and whether to hold them, from the old `sent` before you change anything. At the end build the new `sent` from the row without the fields in dispute.

## Writing The Solution

Read the input, call `sync`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s · f) and the extra space is O(s · f).

Common mistake: Closing every stand that has no row in `rows`. A stand with a typing mistake in its date is not there either, and one bad evening closes stands that are renting out cycles.

**Compare three values, not two, and treat a missing answer as a reason to look.**
