# Lane C3: stage S3 log

## Status (update at every stop)

- Chapters done: 0 of 23 (chapter 1 in progress)
- Problems done: 1 of 290
- Validator: see each chapter below (run on a copy with `translations` removed, FACTORY §4)
- Owner/reviewer: see "For the reviewer" below

## For the coordinating session (things this lane may not edit)

- `lesson@1` has no course value for the DSA track. Lessons here use `course: "lang-cpp"` (they carry C++ and Java
  side by side and runnable code). A `dsa` course value (or `dsa-cp`) in `lesson.schema.json` would be more honest.
- `manifest.json` uses `languages` and `tracks[].translations` (F1 §3.2). The current bundle schema rejects both until
  P02b; the lane's check copy removes them.
- The validator still requires `### Brute force` and `### Optimal` in every DSA editorial, including L0 (DSA-CP.md
  §5d wants a single `### Seedha tareeka` for L0). L0 editorials here keep both headings so they pass today.
- FACTORY §3 gives L0 editorials 1,000–1,500 words; DSA-CP.md §5d says 800. This lane follows FACTORY
  (`target_words: 1000`).
- Dry runs use `parikshaa.visual/trace@1` (problems) and `parikshaa.visual/frames@1` (lessons) as F2 §3.2 designs
  them. Today's validator does not run the trace harness, so the lane checks marker ids itself (Python = steps =
  C++ = Java). When P-slices land the harness, re-run the gates.
- Placement positions: `chapter_index_in_module * 100 + n` (lesson n = 0, problems 1, 2, …).

## Pictures needed

None so far.

## Chapters
