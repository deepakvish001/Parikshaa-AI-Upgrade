# Lane C5 log: stage S5

## Status (top; updated whenever the lane stops)

Started 30 Nov 2026, 01:21 UTC.

- Chapters done: 2 of 23 (`recursion-tree-and-leap-of-faith` lesson + 14; `subsets-and-subsequences` lesson + 12)
- Problems done: 26 of 306 (validated and pushed)
- Validator: every item of chapters 1-2 PASS; the lessons of chapters 3 and 4 PASS too (committed with chapter 2)
- Timing warnings only, under machine load: boss-chain-depths C 351 ms; count-target-split-search C/C++ about 260 ms
  (25% mark is 250 ms)
- Whole-chapter checks on chapters 1 and 2: parity 0 errors, 0 warnings; viz markers 0 errors
- Being written now: chapter 3 `permutations-and-combinations` (11 problems), chapter 4 `backtracking-with-pruning`
  (16 problems)
- For the owner and the coordinator: see "Decisions" and "Owner review" below

## How this lane checks its work

Copied from lane C2 (S2), with the same tools rebuilt in this lane's scratchpad (not committed):

- Validator: `npm ci && npm run build` once, then `node scripts/content-validate.mjs <copy>` on a copy of this folder
  made by the lane's prep script: `translations` removed from every item, the manifest's `languages`,
  `text_language` and `tracks[].translations` removed (bundle schema v1 has no such keys yet), `.hg.md` files left
  out, and lesson `course: "dsa"` changed to `"lang-cpp"` in the copy only (the stricter path: runnable examples and a
  hands-on task are required). One item set at a time.
- Parity (F1 §3.2, own script): every Hinglish text key present and non-empty, arrays the same length, fenced code
  byte-equal, the same `##`/`###`/Note/`[[code-tabs]]`/`[[visual:]]` counts, the same digits (error in statement,
  formats, constraints, rules, hints, samples, quiz; warning elsewhere), the same `{expr}` set in captions, no
  Devanagari, Hinglish editorial headings, a `.hg.md` twin for every `.md`.
- Viz markers (F2 §3.2, own script): the `# viz:` ids in the Python reference equal the `// viz:` ids in the C++ and
  Java references and the visual's `steps`; `watch` and caption names appear in the Python reference; `input.test` is a
  sample; frames 5–12; `code_sync` cpp, java, python.
- Mini-judge (own script) for subagents: builds every test, runs the input validator, checks the Python reference's
  outputs against the given samples, runs all five references, the brute on its groups, every wrong solution (must
  fail with its `expect`), every starter (must compile and fail), input and output sizes under 900 KB, generators
  under 3 s. Java runs with `-Xss64m` like the runner; C/C++ with the default 8 MB stack.
- Problem brief for subagents: `AUTHORING.md` in this folder (lane C2's brief plus the S5 changes in its section 0).

## Decisions taken in this lane (for the coordinator to copy into the tracker's "Faisle" if agreed)

Lane C2's decisions 1–9 are kept (test group mapping, 900 KB inputs, English base with `translations["hi-Latn"]`,
English module titles with Hinglish in `tracks[].translations`, worked examples inside concept sections because of
the 6-block limit, lesson dry runs as `frames@1` and problem dry runs as `trace@1` on `samples-1`, C++ undefined
behaviour as `FAIL`, Java `In` class). New in S5:

1. **Levels.** L2 = `medium` (30+ tests, 3,500-word editorial), L3 = `hard` (40+ tests, 5,000 words).
2. **Starters** are the skeleton plus the named function stubs; `main` reads nothing.
3. **Recursion depth.** Problems state their depth. References deeper than 10^4 in Java run on
   `new Thread(null, ..., "main", 1 << 27)`; C/C++ never rely on more than 10^5 frames; Python is iterative or uses
   a thread with a bigger stack.
4. **`free_modules: 0`** in the S5 manifest (S5 is outside `launch_v1`). The owner decides which S5 modules are free.
5. **Lesson difficulty** `medium` for S5 lessons.

## Chapters

| # | Chapter | Lesson | Problems done / target | Validator | Notes |
|---|---|---|---|---|---|
| 1 | recursion-tree-and-leap-of-faith | written, PASS | 14 / 14 | lesson PASS (16 code blocks, 2 hands-on, 10 quiz); 14 problems PASS (2 L0, 8 L1, 4 L2; 24-41 tests each; 3-5 wrong solutions caught each); parity 0 errors; viz OK | done |
| 2 | subsets-and-subsequences | written, PASS | 12 / 12 | lesson PASS (12 code blocks, 2 hands-on, 7 quiz); 12 problems PASS (5 L1, 7 L2; 31-44 tests each; 3-4 wrong solutions caught each); parity 0 errors; viz OK | done |
| 3 | permutations-and-combinations | written, PASS | 0 / 11 | lesson PASS (14 code blocks, 2 hands-on, 7 quiz) | in progress |
| 4 | backtracking-with-pruning | written, PASS | 0 / 16 | lesson PASS (20 code blocks, 2 hands-on, 7 quiz; 4,533 words against 2,400: s04, s06, s10 could be trimmed) | in progress |

## Pictures needed

None so far (dry runs and text cover S5 chapter 1).

## Owner review

Chapter 1 (`recursion-tree-and-leap-of-faith`):

- Several problems set `"brute": false` on `output_edge` or `boundary` (laddoo-box-splits, ruler-mark-at,
  kth-call-in-tree, merge-work-total, bead-necklace-count) so those groups can hold the largest answers the brute
  cannot reach; the schema allows it and the validator passes. Some `anti` groups mix literal tests and `gen` args.
- `laddoo-box-splits` has a closed form (2n − 1); it teaches the leap of faith as a proof more than as code.
- `boss-chain-depths`: the statement explains the deep-recursion handling per language; it could be cut to the depth
  figure only if the owner wants the learner to find it.
- `relay-chain-total`: with 10^5 values up to 10^9 the input cannot stay under 900 KB, so long tests use small kms on
  most runners and about 10^9 on a few (the int trap still fires); the all-10^9 test has 40,000 runners.
- `halves-and-thirds-leaves`: n ≤ 10^8 with the sum of n per file ≤ 10^8 (spec said 10^6).
- `recursion-tree-work`: the C++ overflow wrong solution uses unsigned long long so it is a clear WA (no undefined
  behaviour).
- `bead-necklace-count`: the TLE wrong solution is in Python; a C++ version passed (g++ -O2 seems to merge the two
  identical calls).
- `kth-call-in-tree` names `runs-with-one-two-four` as "the gully-cricket problem of this chapter"; change if the two
  move apart.
- Measured here: Java default stack overflows near 1.6·10^4 frames of a simple recursion; C++ 64-byte frames at -O0
  fit 10^5 in 7 MB.

Chapter 2 (`subsets-and-subsequences`):

- AUTHORING asks every L2 for a slow idea that TLEs. Only truck-load-split-search and count-target-split-search have a
  TLE wrong solution; in unique-gift-bundles and closest-equal-teams (n ≤ 18 / 20) nothing slow is slow enough, and in
  sum-of-subset-spreads, kth-subset-in-dictionary-order and no-adjacent-stalls the exponential brute is the slow idea
  but no wrong solution is a TLE.
- size-k-masks has no recursion (the task is bitmasks); names capped at 5 letters to keep output under 900 KB.
- sum-of-subset-spreads: prices ≤ 10^6 (not 10^9) so n = 10^5 stays under 900 KB.
- first-bill-to-target: t ≤ 3 (a no-answer bill visits all 2^21 calls).
- unique-gift-bundles: answer capped at 5000 lines (the real maximum for n ≤ 18 is 4,441).
- truck-load-split-search story: a container truck with insurance cover in paise (10^12 kg made no sense).
- no-adjacent-stalls: the Java wrong solution is RE (suffix table of n + 1 entries read at n + 1).

- The lesson's Java hands-on (`java-fast-power`) reads input with `Scanner` (one line, three numbers); problems use the
  `In` class.
