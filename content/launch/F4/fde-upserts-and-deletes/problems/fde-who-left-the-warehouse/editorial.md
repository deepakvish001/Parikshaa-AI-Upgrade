## Problem

**Find from one site's full list who is new there, who is back, and who has left.**

```text
Input
1
{"table": [{"site": "Bhiwandi", "code": "B-1", "by_hand": false, "saved_at": 50, "gone": false}, {"site": "Bhiwandi", "code": "B-2", "by_hand": false, "saved_at": 50, "gone": false}, {"site": "Bhiwandi", "code": "B-3", "by_hand": false, "saved_at": 40, "gone": true}], "listing": {"site": "Bhiwandi", "made_at": 120, "codes": ["B-1", "B-3", "B-4"]}}

Output
{"back": ["B-3"], "gone": ["B-2"], "new": ["B-4"]}
```

`B-4` has no row, `B-3` was marked as gone, and `B-2` is missing from the list.

## Understand The Problem

- Being absent from a list means something only if the list could have held you.
- `new` asks whether a row exists at this site, not whether it can be judged.
- A row marked `gone` is not reported a second time.

> **Note:** A list has the age of the moment at which it was written, not of the moment at which you load it. That is why the client must send `made_at`, or you must note when you asked for it.

## Coming Up With The Solution

### Example 1: a worker who joins while the list travels

The list is written at minute 120. At 130 a worker joins, and a live message saves her row. At 180 we load the list, and she is not in it. Her row was saved after 120, so the list is silent about her, and she stays.

**Why this example?** Everything in it is correct, the list, the message and the table, and a simple comparison would still remove her.

### Brute force

For every code, walk through the table and through the list. With 400 of each it is quick enough, with 40,000 it is not.

### Optimal

Make a set of the listed codes and a dict of this site's rows. Codes of the set without a row are new. Then go through the rows, pass over those typed by hand or saved later, and compare the mark with the list.

## Writing The Solution

Read the input, call `compare`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r + c) per case and the extra space is O(r + c).

Common mistake: Filtering out the later rows first and comparing with what is left. A worker who is in the list and in a later row then looks new, and gets a second row.

**Before a missing name means "gone", ask whether the list could know it.**
