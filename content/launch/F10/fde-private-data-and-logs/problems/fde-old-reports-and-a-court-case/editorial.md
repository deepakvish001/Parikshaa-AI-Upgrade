## Problem

**Sort tonight's records into deleted, held, and unclear.**

```text
Input
1
{"today": "2026-11-30", "keep": {"report": 90, "note": 10}, "records": [{"id": "R1", "kind": "report", "patient": "LP-7", "made": "2026-08-31", "amended": null}, {"id": "R2", "kind": "report", "patient": "LP-7", "made": "2026-09-01", "amended": null}, {"id": "R3", "kind": "report", "patient": "LP-9", "made": "2026-05-02", "amended": null}, {"id": "N1", "kind": "note", "patient": "LP-9", "made": "2026-05-02", "amended": "2026-11-25"}, {"id": "C1", "kind": "consent", "patient": "LP-7", "made": "2020-01-01", "amended": null}], "holds": [{"case": "court-41", "patient": "LP-9", "from": "2026-05-01", "to": "2026-05-31", "placed": "2026-10-01", "lifted": null}]}

Output
{"ask": ["C1"], "delete": ["R1"], "held": {"R3": ["court-41"]}}
```

R1 is one day past its 90 days and R2 is not. R3 would go, but the court case protects it. `consent` has no period, so C1 is a question for a person.

## Understand The Problem

- The days count from the later of `made` and `amended`.
- A hold's period looks at `made` alone.
- A photo has no fate of its own.

> **Note:** A real job writes `held` into its log each night. When a lawyer asks why an old report is still there, the answer is ready.

## Coming Up With The Solution

### Example 1: two holds on one patient

A report was made on 10 March and amended on 1 July, with 5 days to keep. In December it is old. A hold covers March: 10 March lies inside, so the report is held, although the correction in July does not.

**Why this example?** The same record uses two different days, one for its age and one for the hold.

### Brute force

Go through every hold and mark what it protects, then search the whole list for the report of every photo. It is right, but with thousands of records the searching grows with their square.

### Optimal

Keep the holds in force today and a dictionary of records by ID. For each record take the one that decides. Unknown means ask, too young means nothing, then the matching holds decide between held and delete. The order of these questions is the solution.

## Writing The Solution

Read the input, call `night_clean`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r · h) per case and the extra space is O(r).

Common mistake: Treating the photo as a record like any other. Its own period ends first, and the court receives a report without its slides.

**Delete only when every question has a clear answer.**
