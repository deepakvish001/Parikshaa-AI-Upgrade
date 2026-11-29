# Lane C3: stage S3 log

## Status (update at every stop)

- Chapters done: 2 of 23 (math-for-complexity, time-complexity-big-o). In progress: constraints-to-algorithm (lesson done, 10 problems being written), memory-stack-and-heap (lesson and 8 problems being written), classes-and-objects-for-dsa (lesson being written)
- Problems done: 20 of 290 (validated)
- Validator (29 Nov 2026): chapters 1 and 2 each 11/11 PASS; lesson constraints-to-algorithm PASS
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

### 1. math-for-complexity: done (29 Nov 2026)

- Lesson: 13 sections, 2,338 English words (target 1,800), 10 C++/Java code blocks with identical output, frames@1 dry run,
  10 quiz MCQs, hands-on (C++ and Java).
- Problems 10/10 (L0 6, L1 4): rumour-doubling, halving-steps, stair-sum-queries, jar-of-doubling-coins,
  ticket-number-digits, knockout-rounds (L0); growth-table-check, ticket-range-sums, doubling-to-reach,
  divisor-multiples-sum (L1). Tests 24–35 each; every problem has 2–3 wrong solutions caught with their verdict.
- Validator on the stripped copy: 11/11 PASS, no warnings. Own parity + viz check: 0 errors (1 warning:
  `ticket-range-sums` constraints text is the same in both languages, which is fine for a formula list).
- For the reviewer:
  - Several wrong solutions rely on `double` rounding (`log2`, `log10`, `ceil(log2)`): checked on this machine's g++;
    they fail from 2^49 + 1 / 2^49 − 1 / 10^15 − 1 upwards. Editorials explain the cause as rounding of the log result.
  - Output-size caps: tests with the maximum query count use smaller values so expected output stays under 1 MiB
    (stair-sum-queries, ticket-range-sums, doubling-to-reach). Brute is switched off (`"brute": false`) on groups
    where the brute loop would be too slow (samples with n = 10^9).
  - `divisor-multiples-sum --mutate`: 4/6 killed; the 2 survivors look equivalent (array length, empty loop pass).
  - `knockout-rounds` and `growth-table-check` item.json are pretty-printed (indent 2), the others compact. Same content.

### 2. time-complexity-big-o: done (29 Nov 2026)

- Lesson: 12 sections, 2,854 English words (target 2,300), 12 C++/Java code blocks (6 programs, identical output),
  frames@1 dry run (triangle loop), 9 quiz MCQs, hands-on (C++ and Java).
- Problems 10/10 (L0 4, L1 6): loop-shape-counter, comma-separated-roll-call, canteen-queue-rotation,
  running-best-score (L0); even-sum-pairs, same-badge-pairs, fizz-count, halve-or-step, divisor-count-sqrt,
  stacked-cups-total (L1). Tests 26–31 each; 2–4 wrong solutions each, all caught with their verdict.
- Validator on the stripped copy: 11/11 PASS. One warning seen while 5 other agents loaded the machine:
  running-best-score's C reference at 264 ms of its 1000 ms limit (the 25% rule); earlier runs had no warning.
  Own parity + viz check: 0 errors, 0 warnings.
- For the reviewer:
  - comma-separated-roll-call uses n ≤ 10^5 (not 2·10^5): the output line at 2·10^5 would pass 1 MiB.
  - canteen-queue-rotation has no `ArrayList.remove(0)` wrong: after k mod n it runs in ~0.95 s, inside Java's 2 s, so
    it would not fail. The O(n²)-after-mod version is described honestly in the editorial as a `better` approach.
  - Big-n tests use small values (and big values appear in smaller tests) to keep inputs under 1 MiB; each gen.py
    documents its caps.
  - divisor-count-sqrt's brute uses prime factorisation (O(√n)) because the validator runs brute on samples/edge
    with n near 10^12; the `brute` approach text is still the O(n) loop.
  - same-badge-pairs dry run: captions now read a watched scalar `c` (= f[x] / f[v]) instead of indexing the 10^6
    array `f`, which is not in `watch` (fixed by the lane).
