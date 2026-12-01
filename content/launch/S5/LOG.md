# Lane C5 log: stage S5

## From the integrator (30 Nov 2026, launch preview): placement positions renumbered

Every item in this stage had `placement.position` counted from 0 inside its chapter, so the four chapters shared
positions 0-16 in the module "Recursion, backtracking and divide and conquer" and publishing (which orders a module
by position) interleaved them: all four lessons first, then the problems mixed. The integrator renumbered them
on `claude/learn-v2` (29 items changed) as the other lanes do: **position = chapter index in its module (from 0, dsa-cp.json
order) × 100 + n**, the lesson at n = 0 (recursion-tree-and-leap-of-faith 0-14, subsets-and-subsequences 100-112,
permutations-and-combinations 200-211, backtracking-with-pruning 300-303). Use the same rule for every new item
(chapter 4's remaining problems at 304-316, merge-sort-and-inversions at 400+, and so on), and merge
`claude/learn-v2` into this branch before the next push. The validator and the upload now refuse a second item at a
position another item of the bundle holds in the same module, so run it on the whole stage folder, not one chapter.

## Status (top; updated whenever the lane stops)

**Paused 30 Nov 2026, about 03:50 UTC, on the coordinating session's request** (weekly usage 0.84; the owner wants the
budget until the seven-day reset for putting finished content live on staging). Resume is scheduled for
2026-12-01T01:15Z.

- Chapters done: 3 of 23 (`recursion-tree-and-leap-of-faith` lesson + 14, `subsets-and-subsequences` lesson + 12,
  `permutations-and-combinations` lesson + 11)
- Problems done: 37 of 306 (validated and pushed)
- Validator: every pushed item PASS. Timing warnings only, under machine load (boss-chain-depths C 351 ms;
  count-target-split-search C/C++ about 260 ms; the 25% mark is 250 ms)
- Whole-chapter checks on chapters 1-3: parity 0 errors, 0 warnings; viz markers 0 errors

### Exact stop point (chapter 4, `backtracking-with-pruning`, 16 problems: 3 L1, 10 L2, 3 L3)

- Lesson: written, PASS, pushed.
- L1 done, PASS, pushed: `colour-the-stalls` (1), `queens-on-a-small-board` (2), `word-trail-in-grid` (3).
- L2 drafts, NOT validated, NOT in this branch: `queens-with-blocked-cells` (4), `knight-tour-count` (5),
  `rat-maze-all-paths` (6), `mini-sudoku-solver` (7), `crossword-word-fit` (8), `split-into-equal-groups` (9),
  `expression-to-target` (10), `additive-number-split` (11), `ip-like-splits` (12), `longest-simple-path-grid` (13).
  The two writers were stopped mid-way (one was on the Hinglish sudoku editorial, the other on the Hinglish editorial
  of problem 4 of its list, `ip-like-splits`). The drafts are only in the autosave snapshot
  `autosave/claude/learn-v2-content-s5--bedcd2b3`. On resume: restore them from there, run the lane's mini-judge,
  parity and viz checks on each, finish what is missing, then the validator one at a time.
- L3 not started: positions 14-16. Planned slugs: `partition-k-equal-boxes`, `exam-hall-seating`, `cryptarithm-solver`
  (hard, 40+ tests, 5,000-word editorials).
- Specs for every chapter 4 problem are in this lane's scratchpad briefs (`brief-ch4.md` plus the task text). If the
  scratchpad is gone, rebuild them from `AUTHORING.md`, the chapter 4 lesson and the slug list above.
- Then chapters 5-23 in curriculum order.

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
| 3 | permutations-and-combinations | written, PASS | 11 / 11 | lesson PASS (14 code blocks, 2 hands-on, 7 quiz); 11 problems PASS (4 L1, 7 L2; 30-41 tests each; 3-4 wrong solutions caught each); parity 0 errors; viz OK | done |
| 4 | backtracking-with-pruning | written, PASS | 3 / 16 | lesson PASS (20 code blocks, 2 hands-on, 7 quiz; 4,533 words against 2,400: s04, s06, s10 could be trimmed) | paused: 3 L1 PASS; 10 L2 drafts in the autosave snapshot only; 3 L3 not started |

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

Chapter 3 (`permutations-and-combinations`):

- `unique-order-totals` is close to chapter 2's `unique-gift-bundles` (same skip-and-break search; n = 25 and a work
  bound are new). Merge, change or keep both.
- `unique-order-totals`, `friendly-seating-count` and `k-teams-with-skill-window` promise in the statement a bound on
  the search's calls (checked by the validator), so the slow ideas TLE while the reference is safe. k-teams raised n to
  40 for that. The owner may want other wording.
- `distinct-arrangements-with-repeats` has no TLE wrong solution (output under 900 KB keeps n ≤ 9, too small for
  anything to be slow).
- Bounds changed to keep files under 900 KB: `team-picks-k-of-n` n ≤ 17; `next-roll-number` sum of n ≤ 7·10^4;
  `coin-combos-reusable` at most 6000 combinations.
- `kth-arrangement-of-letters` and `next-bigger-same-digits`: the Java int wrong solutions are RE (index out of the
  pool; nextInt throws).

Chapter 4 (L1 so far):

- `word-trail-in-grid`: the letter-count prune is taught but not required (an unpruned Python run is about 2.6 s of 3 s).
- `queens-on-a-small-board`: the Java wrong solution hard-codes 0 / none for n < 4.

- The lesson's Java hands-on (`java-fast-power`) reads input with `Scanner` (one line, three numbers); problems use the
  `In` class.
