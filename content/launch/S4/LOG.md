# Lane C4 log: stage S4

## Status (top; updated whenever the lane stops)

Resumed 1 Dec 2026 after the stop for the weekly limit (the limit allowed work again); chapters 20–29 finished and pushed. **S4 is COMPLETE: 29 of 29 chapters, 446 of 446 problems** (2 Dec 2026).

Started 30 Nov 2026, 01:21 UTC; paused 30 Nov 03:40 UTC on the coordinator's request; resumed 1 Dec 01:15 UTC after
the seven-day reset (claude/learn-v2 merged in first; PR #105 with chapters 1–3 was merged on 30 Nov).

- Chapters done: 29 of 29 (S4 COMPLETE) (prefix-sums, prefix-2d-and-difference-arrays, subarrays-and-kadane, two-pointers,
  array-in-place-tricks, sliding-window-fixed, sliding-window-variable, matrix-patterns, dohraao-array-techniques;
  hashing-patterns, prefix-sum-with-hashmap, hash-set-tricks, string-interview-patterns) — modules "Array techniques"
  and "Hashing patterns" complete; module "Sorting thinking, binary search and the basics of greedy" 1 of 7
  (elementary-sorts, counting-sort-and-sort-thinking, binary-search-basics, binary-search-boundaries, greedy-basics,
  binary-search-on-answer, dohraao-hashing-and-search: 7 of 7, module complete); module "Bits and the basics of maths" complete (6 of 6); module "Contest skills I and the S4 ladder" complete (stress-testing, upsolving-and-practice-log, ladder-1000-1200)
- Problems done: 446 of 446 (validated and pushed; chapters 1–19 merged via PRs #105, #107, #110, #113, #114, #116, #118;
  chapters 20–29 in PR #122)
- Validator: from chapter 4 the real folder is validated directly (`node scripts/content-validate.mjs <folder>
  --unsafe-local`; v1.1 accepts translations and `course: "dsa"`; this container has no Docker). All 47 earlier items
  re-pass the v1.1 gates (--no-run); two-pointers 23/23 PASS; array-in-place-tricks 15/15 PASS; sliding-window-fixed 15/15 PASS; sliding-window-variable 23/23 PASS; matrix-patterns 15/15 PASS; dohraao-array-techniques 13/13 PASS; hashing-patterns 17/17 PASS; prefix-sum-with-hashmap 16/16 PASS; hash-set-tricks 14/14 PASS; string-interview-patterns 17/17 PASS; elementary-sorts 13/13 PASS; counting-sort-and-sort-thinking 15/15 PASS; binary-search-basics 17/17 PASS; binary-search-boundaries 21/21 PASS; greedy-basics 19/19 PASS; binary-search-on-answer 24/24 PASS (no warnings); dohraao-hashing-and-search 13/13 PASS; bit-manipulation-basics 17/17 PASS; bitmask-subsets-and-xor-tricks 16/16 PASS; number-theory-basics 17/17 PASS; modular-arithmetic-and-fast-power 15/15 PASS (no warnings); constructive-basics 15/15 PASS; hashing-pitfalls 7/7 PASS; stress-testing 11/11 PASS; upsolving-and-practice-log 9/9 PASS (no warnings); ladder-1000-1200 31/31 PASS; all 475 S4 items (29 lessons, 446 problems) pass `--no-run` (after `node scripts/content-schemas.mjs && npm run build` on the merged base). Parity 0 errors, viz 0 errors;
  `node scripts/content-launch-dupes.mjs`: 0 duplicates across S0–S5.
- Language gates (P03, branch claude/learn-v2-gates, checked on a scratch worktree with `--no-run`): chapters
  26–29 pass, 58/58 items (2 Dec; warnings only: sentences averaging over 20 words, one Hinglish sample explanation at
  68% of the English length); chapters 20–25 pass, 93/93 items; only warnings (sentences averaging just over 20 words, one Hinglish revision card at 74% of
  the English length, 2 literal tests over 2 KB in zero-sum-distinct-values).
- PR #122 CI: `security` is red on the base's npm audit (glob/minimatch, nodemailer advisories; lockfile identical to
  claude/learn-v2); GitGuardian is red on 3 false positives (the editorial line that counts all strings as 26^n in vowel-passwords-count, reworded
  since) that only the owner can mark as false positives in the GitGuardian dashboard (incidents 42529728, 42529729).
- Notes for the owner and the coordinating session: see "Decisions" and "For the reviewer" below; open owner
  decisions: mandi-best-trade vs S1 best-single-trade; move-zeros-keep-order and remove-repeat-tokens vs their S2
  twins (chapter 4 notes).

## How this lane checks its work

The same method as lane C2 (`content/launch/S2/LOG.md`), with tools rebuilt in this lane's scratchpad (C2's were
never committed; FACTORY §4 says the parity check is not committed, so these are not either):

- Validator (chapters 1–3): `npm ci && npm run build` once, then `node scripts/content-validate.mjs <copy>` on a copy made by the
  lane's prep script: `translations` removed from every item, the manifest's `languages`, `text_language` and
  `tracks[].translations` removed (bundle schema v1 has no such keys yet), `*.hg.md`, LOG.md and AUTHORING.md left out,
  and lesson `course: "dsa"` changed to `"lang-cpp"` in the copy only (the v1 lesson schema has no `dsa` yet;
  `lang-cpp` is the stricter path: runnable examples and a hands-on task are required). One chapter at a time.
- Mini-judge (own script, for the problem writers): builds every test, checks the 900 KB input/output cap, runs the
  input validator, makes expected outputs with the Python reference, compiles and judges every reference, the brute
  (brute groups only), the wrong solutions (each must fail with its `expect`) and the starters (must compile and fail),
  with the runner's compiler flags.
- Parity (F1 §3.2, own script): every Hinglish text key present and non-empty, arrays the same length (matched by
  id / group / name), fenced code byte-equal, the same `##` / `###` / Note / `[[code-tabs]]` / `[[visual:]]` counts,
  the same digits (error in short fields, warning in long text), no Devanagari, length ratio, Hinglish editorial
  headings, a `.hg.md` twin for every base `.md`, English editorial words against the target.
- Viz (F2 §3.2, own script): the `# viz:` ids in the Python reference = the `// viz:` ids in C++ and Java = the
  visual's `steps`; `watch` names in the Python reference; caption expressions use only the allowed syntax and
  watched names; then a stand-in trace harness runs the Python reference on `samples-1` under `sys.settrace`, takes a
  snapshot after every marked line, counts the frames (aim 5–12) and fills every caption. Lessons (frames@1): 3–20
  frames, state keys are layers, and the output layer follows `check.code`'s expected output.
- Validator (from chapter 4): the v1.1 validator takes the real items, so no copy is stripped; it runs with
  `--unsafe-local` in this disposable container (no Docker here), one chapter at a time, and
  `node scripts/content-launch-dupes.mjs` runs before every push (slugs and titles unique across all stages).
- Writers are subagents, several problems in parallel; the mini-judge is light, the real validator runs one chapter
  at a time.

## Decisions taken in this lane (for the coordinator to copy into the tracker's "Faisle" if agreed)

1. Test groups, input size, base language, L-level difficulty and the 5 editorial headings: as lane C2 decided
   (S2 LOG decisions 1–4), so the three lanes stay alike.
2. Module titles: English base titles in the manifest ("Array techniques", "Hashing patterns", "Sorting thinking,
   binary search and the basics of greedy", "Bits and the basics of maths", "Contest skills I and the S4 ladder");
   the dsa-cp.json Hinglish titles in `tracks[].translations["hi-Latn"].modules`. Positions inside a module:
   chapter_index (from 0) · 100 + n, the lesson at n = 0 (as lane C3).
3. Starters (DSA-CP §5d): S4 starters are the template only (fast I/O and an empty `solve()`/`main`), and every
   chapter has at least 1 blank-file problem (only an empty `main`).
4. L2/L3 slow idea: besides `brute.py` (role brute, small groups only), each L2/L3 problem has the brute force in
   C++ or Java as a wrong solution with `expect: "TLE"`, and its large tests are sized so it runs well over the limit.
5. Lesson `course`: `"dsa"` in the item (the honest value), mapped to `"lang-cpp"` in the validation copy until the
   lesson schema has a DSA course value.

## Chapters

| # | Chapter | Lesson | Problems done / target | Validator | Notes |
|---|---|---|---|---|---|
| 1 | prefix-sums | PASS (10 code blocks, 8-frame dry run, 10 quiz, 5 Q&A, hands-on 6 tests) | 16 / 16 (12 L1, 4 L2) | 17/17 PASS; 31–39 tests each; 3–4 wrong solutions caught each; parity 0; viz 0 | done |
| 2 | prefix-2d-and-difference-arrays | PASS (10 code blocks, 10-frame dry run, 7 quiz, 5 Q&A, hands-on 8 tests) | 14 / 14 (8 L1, 6 L2) | 15/15 PASS; 33–42 tests each; 3–5 wrong solutions caught each; parity 0; viz 0 | done |

| 3 | subarrays-and-kadane | PASS (10 code blocks, 10-frame dry run, 6 quiz, 6 Q&A, hands-on 12 tests) | 14 / 14 (6 L1, 8 L2) | 15/15 PASS; 35–45 tests each; 3–5 wrong solutions caught each; parity 0; viz 0 | done |
| 4 | two-pointers | PASS (12 code blocks, 7-frame dry run, 8 quiz, 4 Q&A, hands-on 11 tests) | 22 / 22 (10 L1, 10 L2, 2 L3) | 23/23 PASS (direct, v1.1); 35–42 tests each; 3–5 wrong solutions caught each; parity 0; viz 0; dupes 0 | done |
| 5 | array-in-place-tricks | PASS (10 code blocks, 9-frame dry run, 7 quiz, 4 Q&A, hands-on 11 tests) | 14 / 14 (6 L1, 8 L2) | 15/15 PASS (direct); 33–44 tests each; 3–5 wrong solutions caught each; parity 0; viz 0; dupes 0 | done |
| 6 | sliding-window-fixed | PASS (10 code blocks, 10-frame dry run, 6 quiz, 4 Q&A, hands-on 14 tests) | 14 / 14 (8 L1, 6 L2) | 15/15 PASS (direct); 38–42 tests each; 3–4 wrong solutions caught each; parity 0; viz 0; dupes 0 | done |
| 7 | sliding-window-variable | PASS (12 code blocks, 10-frame dry run, 7 quiz, 4 Q&A, hands-on 13 tests) | 22 / 22 (8 L1, 12 L2, 2 L3) | 23/23 PASS (direct); 36–46 tests each; 3–4 wrong solutions caught each; parity 0; viz 0; dupes 0 | done |
| 8 | matrix-patterns | PASS (12 sections, grid dry run, 7 quiz, hands-on task) | 14 / 14 (8 L1, 6 L2) | 15/15 PASS (direct); 31–45 tests each; 3–4 wrong solutions caught each; parity 0; viz 0; dupes 0 | done |
| 9 | dohraao-array-techniques | PASS (10 sections, 10 code blocks, 8-frame dry run, 6 quiz, 4 Q&A, hands-on 15 tests) | 12 / 12 (4 L1, 8 L2) | 13/13 PASS (direct, no warnings); 37–42 tests each; 4–5 wrong solutions caught each; parity 0; viz 0; dupes 0 | done |
| 10 | hashing-patterns (module 2, index 0) | PASS (12 sections, 12 code blocks, 9-frame dry run, 7 quiz, 4 Q&A, hands-on 14 tests) | 16 / 16 (10 L1, 6 L2) | 17/17 PASS (direct); 36–40 tests each; 3–4 wrong solutions caught each; parity 0; viz 0; dupes 0 | done |
| 11 | prefix-sum-with-hashmap (module 2, index 1) | PASS (12 sections, 12 code blocks, 9-frame dry run, 6 quiz, hands-on 14 tests) | 15 / 15 (3 L1, 10 L2, 2 L3) | 16/16 PASS (direct, no warnings); 34–49 tests each; 4–5 wrong solutions caught each; parity 0; viz 0; dupes 0 | done |
| 12 | hash-set-tricks (module 2, index 2) | PASS (13 sections, 12 code blocks, 10-frame dry run, 6 quiz, 4 Q&A, hands-on 13 tests) | 13 / 13 (4 L1, 9 L2) | 14/14 PASS (direct); 37–42 tests each; 3–5 wrong solutions caught each; parity 0; viz 0; dupes 0 | done |
| 13 | string-interview-patterns (module 2, index 3) | PASS (12 sections, 10 code blocks, 11-frame dry run, 7 quiz, 4 Q&A, hands-on 13 tests) | 16 / 16 (4 L1, 10 L2, 2 L3) | 17/17 PASS (direct); 35–50 tests each; 3–5 wrong solutions caught each; parity 0; viz 0; dupes 0 | done |
| 14 | elementary-sorts (module 3, index 0) | PASS (11 sections, 10 code blocks, 8-frame dry run, 7 quiz, 4 Q&A, hands-on 13 tests) | 12 / 12 (6 L0, 6 L1) | 13/13 PASS (direct, no warnings); 31–38 tests each; 3 wrong solutions caught each; parity 0; viz 0; dupes 0 | done |
| 15 | counting-sort-and-sort-thinking (module 3, index 1) | PASS (12 sections, 10 code blocks, 11-frame dry run, 6 quiz, hands-on 12 tests) | 14 / 14 (8 L1, 6 L2) | 15/15 PASS (direct); 36–43 tests each; 3–4 wrong solutions caught each; parity 0; viz 0; dupes 0 | done |
| 16 | binary-search-basics (module 3, index 2) | PASS (11 sections, 10 code blocks, 9-frame dry run, 8 quiz, 4 Q&A, hands-on 13 tests) | 16 / 16 (2 L0, 10 L1, 4 L2) | 17/17 PASS (direct); 33–43 tests each; 3–5 wrong solutions caught each; parity 0; viz 0; dupes 0 | done |
| 17 | binary-search-boundaries (module 3, index 3) | PASS (14 sections, 12 code blocks, 11-frame dry run, 7 quiz, 4 Q&A, hands-on 15 tests) | 20 / 20 (4 L1, 13 L2, 3 L3) | 21/21 PASS (direct); 34–43 tests each; 3–5 wrong solutions caught each; parity 0; viz 0; dupes 0 | done |
| 18 | greedy-basics (module 3, index 4) | PASS (13 sections, 12 code blocks, 10-frame dry run, 8 quiz, 4 Q&A, hands-on 23 tests) | 18 / 18 (8 L1, 9 L2, 1 L3) | 19/19 PASS (direct); 36–43 tests each; 3–5 wrong solutions caught each (each with a tempting wrong greedy); parity 0; viz 0; dupes 0 | done |
| 19 | binary-search-on-answer (module 3, index 5) | PASS (14 sections, 10 code blocks, 7-frame dry run, 7 quiz, 4 Q&A, hands-on 24 tests) | 23 / 23 (3 L1, 15 L2, 5 L3) | 24/24 PASS (direct, no warnings); 35–45 tests each; 3–5 wrong solutions caught each; parity 0; viz 0; dupes 0 | done |
| 20 | dohraao-hashing-and-search (module 3, index 6) | PASS (10 code blocks) | 12 / 12 (4 L1, 8 L2) | 13/13 PASS (direct); 33–39 tests each; 3–5 wrong solutions caught each; parity 0; viz 0; dupes 0 | done |
| 21 | bit-manipulation-basics (module 4, index 0) | PASS (13 sections, 12 code blocks, 7-frame dry run, 8 quiz, hands-on 22 tests) | 16 / 16 (2 L0, 10 L1, 4 L2) | 17/17 PASS (direct); 32–39 tests each; 3–4 wrong solutions caught each; parity 0; viz 0; dupes 0 | done |
| 22 | bitmask-subsets-and-xor-tricks (module 4, index 1) | PASS (13 sections, 14 code blocks, 9-frame dry run, 7 quiz, 4 Q&A, hands-on 19 tests) | 15 / 15 (4 L1, 9 L2, 2 L3) | 16/16 PASS (direct); 32–43 tests each; 3–4 wrong solutions caught each; parity 0; viz 0; dupes 0 | done |
| 23 | number-theory-basics (module 4, index 2) | PASS (10 sections, 10 code blocks, 10-frame dry run, 8 quiz, 4 Q&A, hands-on 19 tests) | 16 / 16 (10 L1, 6 L2) | 17/17 PASS (direct); 33–39 tests each; 3–4 wrong solutions caught each; parity 0; viz 0; dupes 0 | done |
| 24 | modular-arithmetic-and-fast-power (module 4, index 3) | PASS (12 sections, 10 code blocks, 8-frame dry run, 7 quiz, 4 Q&A, hands-on 20 tests) | 14 / 14 (6 L1, 8 L2) | 15/15 PASS (direct, no warnings); 32–37 tests each; 3–5 wrong solutions caught each; parity 0; viz 0; dupes 0 | done |
| 25 | constructive-basics (module 4, index 4) | PASS (11 sections, 10 code blocks, 8-frame dry run, 6 quiz, 3 Q&A, hands-on 22 tests) | 14 / 14 (8 L1, 6 L2) | 15/15 PASS (direct; custom checker.py on all 14); 32–41 tests each; 3–5 wrong solutions caught each; parity 0; viz 0; dupes 0 | done |
| 26 | hashing-pitfalls (module 4, index 5) | PASS (11 sections, 8 code blocks, 11-frame dry run, 6 quiz, 3 Q&A, hands-on 21 tests) | 6 / 6 (2 L1, 4 L2) | 7/7 PASS (direct); 37–41 tests each; 3–4 wrong solutions caught each; parity 0; viz 0; dupes 0 | done |
| 27 | stress-testing (module 5, index 0) | PASS (13 sections, 8 code blocks, 8-frame dry run, 6 quiz, 3 Q&A, hands-on C++ + Java 21 tests) | 10 / 10 (4 L1, 6 L2) | 11/11 PASS (direct); 37–41 tests each; 2–5 wrong solutions caught each; parity 0; viz 0; dupes 0 | done |
| 28 | upsolving-and-practice-log (module 5, index 1) | PASS (11 sections, 6 code blocks, no visual per spec, 6 quiz, 3 Q&A, hands-on C++ + Java 18 tests) | 8 / 8 (4 L1, 4 L2) | 9/9 PASS (direct, no warnings); 35–39 tests each; 3–4 wrong solutions caught each; parity 0; viz 0; dupes 0 | done |
| 29 | ladder-1000-1200 (module 5, index 2) | PASS (10 sections, 8 code blocks, no visual per spec, 5 quiz, 3 Q&A, hands-on C++ + Java 7 tests) | 30 / 30 (18 L1, 12 L2) | 31/31 PASS (direct); 35–41 tests each; 3–4 wrong solutions caught each; parity 0; viz 0; dupes 0 | done |

## Pictures needed

None so far (S4 uses text and dry runs).

## For the reviewer

### prefix-sums (chapter 1)

- Problems (position: slug, level): 1 rainfall-range-totals L1 (the chapter's blank-file problem), 2 over-runs-zero-based,
  3 even-readings-in-range, 4 vowel-count-queries, 5 xor-range-locks, 6 equal-weight-split-point, 7 lowest-wallet-start,
  8 best-k-day-stretch, 9 stair-climb-effort, 10 average-target-check, 11 split-zeros-ones-score, 12 peak-score-until-day
  (L1); 13 circular-track-sums, 14 fair-removal-count, 15 min-flips-sorted-signal, 16 stock-days-queries (L2).
  English editorials 2,547–2,833 words (L1) and 3,516–3,621 (L2); Hinglish about the same.
- 900 KB cap: some stated limits cannot all be reached in one test. best-k-day-stretch, peak-score-until-day,
  rainfall-range-totals and stock-days-queries keep the stated limits but their longest tests use short numbers
  (explained at the top of each gen.py). Other problems chose smaller n/q so the full test fits.
- L2 TLE wrong solutions (C++): circular-track-sums > 3x on 12 tests, fair-removal-count up to 9x,
  min-flips-sorted-signal > 10x, stock-days-queries 3.2–5.7x (closest to the line; on a faster runner it still TLEs
  but with a smaller margin). L1 problems with a slow idea that cannot TLE under the cap (average-target-check,
  stair-climb-effort) have no TLE wrong; their editorials say so.
- int-overflow wrongs live in Java (defined wrap, so WA); the C++ one in rainfall-range-totals is `FAIL` (undefined).
  equal-weight-split-point and fair-removal-count catch the int wrong only with hand-built tests whose sides differ
  by exactly 2^32 (wrap keeps true equalities); the editorials explain why random tests miss it.
- xor-range-locks has no int-breaking test on purpose: XOR of values below 2^30 stays below 2^30.
- Lesson: the C++ overflow demo wraps through `unsigned` (signed overflow is undefined); Java uses a real `int`. Section 9
  says `partial_sum` keeps its running total in the input's element type; please confirm the wording. The lesson's
  canteen-card example and the problem lowest-wallet-start share the idea, with different stories and numbers.
- `rating` is set on every problem (schema allows it); limits use JavaScript 2000 ms as the brief says.

### prefix-2d-and-difference-arrays (chapter 2)

- Problems (position: slug): 101 orchard-rectangle-mangoes (blank-file), 102 hall-seat-count, 103 best-square-plot,
  104 bus-route-boarding, 105 salary-hike-rounds, 106 festival-lights-on, 107 paint-the-fence-layers, 108
  meeting-room-peak (L1); 109 carpet-layers-grid, 110 covered-by-exactly-k-carpets, 111 updates-then-range-queries,
  112 remove-one-booking-max-free, 113 arithmetic-progression-add, 114 paint-then-rectangle-sums (L2).
- First use of the `grid` view layer in trace dry runs (orchard, hall, best-square, carpet, covered, paint-then), with
  no `focus` on grid steps because F2 does not define a grid `at` yet, and first use of a step `when`. Check these
  when the trace harness lands. The lesson's frames@1 dry run marks 2 active cells with an index list.
- 900 KB cap: most problems keep their stated limits but the longest tests use short numbers (each gen.py says so).
  best-square-plot raised its stated limits to n, m ≤ 1000 so the O(n·m·k²) loop really TLEs (about 4x).
  paint-then-rectangle-sums keeps v ≤ 10^5 so every total stays below 2^53 (exact in JavaScript).
- TLE margins: bus-route-boarding's C++ per-stop loop is only about 2.5x (L1, so not required; it may stop failing on
  a much faster runner, then drop it); the L2 TLE wrongs are 3.3x to over 20x. Some L2 TLE wrongs are Java, because
  GCC -O2 vectorises the C++ brute too well under the size cap.
- hall-seat-count `constraints_structured` had `min_length`/`max_length` (not in the schema); moved to `note`. The
  brief now says which fields exist.
- No 64-bit trap where values cannot pass 2^31 (paint-the-fence-layers, meeting-room-peak, festival-lights-on);
  the editorials say `int` is safe there.

### subarrays-and-kadane (chapter 3)

- Problems (position: slug): 201 cricket-best-spell (blank-file), 202 mandi-best-trade, 203 worst-loss-stretch, 204
  positive-stretches-count, 205 pick-or-block-best, 206 longest-best-stretch (L1); 207 circular-ring-best-sum, 208
  best-stretch-min-length-k, 209 best-stretch-one-deletion, 210 flip-one-block-total, 211 strip-best-rectangle, 212
  repeated-tape-best-sum, 213 two-disjoint-best-stretches, 214 alternating-sign-stretch (L2).
- **Overlap to decide:** S1 already has `best-single-trade` (buy once, sell later, 0 floor). `mandi-best-trade` is the
  same task, now with its own story (potatoes in Agra cold storage) and taught as Kadane on daily price changes. Keep
  both, or swap mandi-best-trade for another L1. S1 `juice-stall-best-streak` (was `best-streak-sum`; plain max subarray) is why
  cricket-best-spell also asks for the start and end with a stated tie rule.
- positive-stretches-count: n ≤ 4000 (not 3000) so the O(n^3) triple loop really TLEs (3.75x in C++).
- flip-one-block-total: the O(n^2) TLE wrong is only 1.7x on its 2 tests with values near 10^9 (the 900 KB cap), 13x
  on the n = 2·10^5 tests; the verdict holds.
- strip-best-rectangle keeps n ≤ 100, m ≤ 2000; the Python reference uses map/accumulate to stay at 1.2 s of 3 s.
  repeated-tape-best-sum's JavaScript reference uses BigInt for the last step (answers up to 10^18).
- Dry-run `focus.at` uses an expression (`i % n`) in repeated-tape-best-sum; captions in two problems use 0-based
  indexes while statements count from 1 (the editorials say so).
- Lessons: quiz options in prefix-sums and prefix-2d-and-difference-arrays had the answer at option 0 almost always;
  shuffled (same order in both languages; no explanation names a position). Lesson writers now spread answers.

### two-pointers (chapter 4)

- Problems (position: slug): 301 budget-pair-count-sorted (blank-file), 302 closest-pair-to-target, 303
  remove-repeat-tokens, 304 move-zeros-keep-order, 305 common-in-two-sorted, 306 is-subsequence-word, 307
  reverse-vowels-only, 308 clean-palindrome-first-mismatch, 309 squares-of-sorted-signed, 310 boats-of-two (L1); 311
  count-triplets-below, 312 three-sum-zero-unique, 313 four-sum-count-small, 314 container-max-water, 315
  trapped-rainwater-two-ptr, 316 two-strings-backspace-compare, 317 pair-difference-count, 318
  smallest-gap-two-lists, 319 remove-duplicates-at-most-twice, 320 stall-pairs-far-apart (L2); 321
  count-pairs-in-range-sum, 322 three-shops-closest-prices (L3 stretch).
- **Overlaps to decide:** remove-repeat-tokens is the task of S2 `remove-sorted-duplicates` (new story, slow/fast
  framing); move-zeros-keep-order is S2 `move-zeros-to-end` plus a count of moved boxes. The planned
  `palindrome-after-cleaning` slug already exists in S2 with the same task, so this chapter has
  `clean-palindrome-first-mismatch` instead (prints the first mismatching pair's positions).
- Limits changed for real reasons: count-triplets-below n ≤ 4000 (Python reference under half its limit);
  four-sum-count-small n ≤ 1000 with an O(n^2) pair-sum-map reference (at n = 400 the O(n^4) brute does not TLE; the
  editorial teaches the O(n^3) two-pointer method as "Better"); remove-duplicates-at-most-twice n ≤ 4·10^5 (TLE
  margin); count-pairs-in-range-sum prices up to 2·10^9 (so a_i + a_j really overflows int).
- TLE margins at the edge: two-strings-backspace-compare's erase brute is 4–5x only on its anti tests (1.3–1.5x on
  random_large, still TLE); three-sum-zero-unique 3.4x on one test (4.9–23.6 s on the rest).
- three-shops-closest-prices: the editorial proves the tie rule comes for free with the three-pointer walk; checked
  against brute on 120,000 small inputs.
- trapped-rainwater-two-ptr: the C reference is the prefix-max/suffix-max ("Better") version on purpose.
- The lesson's dry run uses the frames shorthand `muted` and `done` for the first time; check when the gate that
  normalises them lands.

### array-in-place-tricks (chapter 5)

- Problems (position: slug): 401 cyclic-sort-roll-calls (blank-file), 402 all-missing-badges, 403 all-twice-badges,
  404 three-colour-flags, 405 majority-vote-candidate, 406 mark-visited-rooms (L1); 407 first-missing-positive-shelf,
  408 majority-third-votes, 409 duplicate-by-cycle-walk, 410 two-lost-seat-numbers, 411 rebuild-by-index-offset, 412
  count-values-in-place, 413 min-swaps-three-colours, 414 min-swaps-permutation-sort (L2).
- A judge cannot see extra memory, so every in-place problem also passes with an ordinary extra array; each
  editorial teaches the O(1)-space trick as the interview skill and says so plainly.
- **Overlaps to decide:** cyclic-sort-roll-calls prints the cyclic-sort swap count, which equals n − cycles, the
  same number min-swaps-permutation-sort asks for (different story, output and reasoning: A-rung warm-up vs proof).
  count-values-in-place is S2 `count-the-votes`'s task, here taught with offset counting.
- three-colour-flags counts a swap only when the two flags differ (counting every call would always be #0 + #2).
- majority-third-votes: random tests never caught the "empty slot checked first" bug; a `trap` generator mode does.
- two-lost-seat-numbers has a minimal test whose second line is empty (n = 2); the validator passes it.
- min-swaps-permutation-sort states n ≤ 2·10^5 but its largest test is n = 1.4·10^5 (a full permutation of 2·10^5 is
  about 1.3 MB; values must be exactly 1..n, so short numbers are not possible).
- duplicate-by-cycle-walk has a wrong solution that loops forever (restarting phase 2 at a[0]): an expected TLE, not
  a slow brute; the brute-force TLE is a separate C++ pair check.

### sliding-window-fixed (chapter 6)

- Problems (position: slug): 501 k-hour-rain-average (blank-file), 502 window-sums-printout, 503 vowel-rich-window,
  504 min-recolor-k-run, 505 first-negative-each-window, 506 window-all-distinct-count, 507 calm-k-minutes-trick, 508
  max-points-ends-k-cards (L1); 509 circular-group-ones-swaps, 510 window-sum-divisible-count, 511
  min-diff-k-students, 512 two-windows-max-total, 513 exact-d-distinct-windows, 514 window-most-common-changes (L2).
- k-hour-rain-average: the planned "integer division sum/k ≥ T" wrong cannot fail (for whole T it is the same test as
  sum ≥ T·k), nor can a double average at these limits; a `>` vs `≥` wrong is used, and the editorial explains why.
- max-points-ends-k-cards: the "forgets k = n" wrong is a Java RE (natural sliding code handles the empty window).
- window-most-common-changes: the "never lowers maxf" wrong fails only because the reference adds before it removes
  (the window briefly holds k+1); the editorial says so and links it to the "longest run after t changes" trick.
- window-sum-divisible-count defines the remainder as 0..m−1, so the C++/Java negative `%` trap is real.
- window-all-distinct-count states n ≤ 10^5; min-diff-k-students n ≤ 1.5·10^5 with heights 1000..2000 (stated
  limits reached under 900 KB). min-diff-k-students' O(n·k) TLE is about 4.3x (the thinnest in the chapter).
- The lesson's dry run uses two `vars` layers (variables and the count table); if the trace gate wants a `map`
  layer for the table, change it there.

### sliding-window-variable (chapter 7)

- Problems (position: slug): 601 budget-longest-stretch (blank-file), 602 shortest-stretch-reach-target, 603
  longest-ones-after-k-flips, 604 longest-at-most-two-kinds, 605 count-subarrays-product-below, 606
  longest-k-distinct-letters, 607 count-subarrays-sum-at-most, 608 longest-same-after-k-replacements (L1); 609
  exact-k-distinct-subarrays, 610 count-k-odd-subarrays, 611 count-substrings-all-three, 612 min-window-all-letters,
  613 shortest-with-all-kinds, 614 shortest-k-ones-window, 615 longest-diff-at-most-k, 616 min-removals-ends-to-sum,
  617 longest-ones-after-one-delete, 618 longest-subarray-sum-equals-nonneg, 619 subarrays-at-most-k-repeats, 620
  max-score-unique-block (L2); 621 shortest-sum-at-least-with-negatives, 622 every-letter-at-least-k (L3 stretch).
- Finding (two writers independently, stress-tested): for a LONGEST window, shrinking with a single `if` instead of
  `while` is still correct (the window never shrinks, it slides), so it cannot be a wrong solution there; the
  editorials explain the trick and use it as a teaching point, and the shortest-window problem shows where `if`
  really breaks. longest-same-after-k-replacements keeps a top count that is never lowered; the editorial argues why
  that is safe — worth a reviewer's check.
- shortest-sum-at-least-with-negatives (L3) shows where the plain window fails on negatives and uses prefix sums +
  a monotonic deque; the editorial forward-references S5 for the deque.
- Limits for the 900 KB cap or the Python time: every-letter-at-least-k n ≤ 10^5 (Python O(26·n) under half its
  limit); shortest-with-all-kinds n ≤ 10^5; shortest-k-ones-window k ≤ 100 (comparison cost ≤ k·n, proved);
  count-subarrays-product-below K ≤ 10^6 with a[i] ≤ 1000 (window product below 10^9).
- count-subarrays-sum-at-most's O(n^2) TLE wrong is only about 2x (L1; n is capped at 10^5 by the input size).
- Several "forgets to erase at count 0" / "no guard" wrongs crash (Java RE) rather than WA; marked RE.

### matrix-patterns (chapter 8)

- Problems (position: slug): 701 spiral-kth-cell (blank-file), 702 rotate-anticlockwise-in-place, 703
  zigzag-diagonal-print, 704 sorted-grid-search-steps, 705 zero-rows-cols-marking, 706 layer-sums-rings, 707
  rotation-match-check, 708 count-negatives-sorted-grid (L1); 709 rotate-layer-k-steps, 710 life-step-in-place, 711
  diagonal-sort-matrix, 712 spiral-cell-value-query, 713 count-sorted-grid-at-most, 714 saddle-points-grid (L2).
- The lesson's dry run uses a grid `path` field whose shorthand is a guess (F2 has no grid path yet); please check
  when the trace harness lands. zero-rows-cols-marking and layer-sums-rings use step `when` conditions.
- spiral-kth-cell prints -1 when k > n·m, so the no-guard wrong fails. rotate-anticlockwise-in-place has edge tests the
  double-swap and transpose-only wrongs pass on purpose (other tests catch them).
- life-step-in-place uses our own rule (lit stays with 2–4 lit neighbours, dark lights with exactly 3), n, m ≤ 300 for
  Python speed.
- TLE wrongs: diagonal-sort-matrix uses a scan-per-slant brute (bubble sort cannot TLE at these sizes);
  count-sorted-grid-at-most and sorted-grid-search-steps are Java (g++ vectorises the C++ count loop; about 2.7–3.9x);
  saddle-points-grid's rescan brute TLEs only on thin grids (square grids are fast; the editorial explains the shape
  effect). count-negatives-sorted-grid and rotation-match-check (L1) have brutes that are fast enough, stated in the
  editorials.
- spiral-cell-value-query: the brute uses a ring-count method for huge boards (checked against a full fill on small
  boards); the Java int overflow comes from the offsets (up to about 4·10^9), not from n+m.
- sorted-grid-search-steps: the Python reference caches answers by x; a plain Python walk also passes (worst about
  1.9 s of 3 s), so two big tests were cut to q = 2·10^4.
- Validator timing warnings (not errors): the C/C++ references of rotate-anticlockwise-in-place and
  zigzag-diagonal-print take 255–269 ms on the largest test, just over a quarter of the 1 s limit; the time is input
  reading and output of 10^5-cell grids.


### dohraao-array-techniques (chapter 9)

- A timed review: statements do not name the technique; each editorial shows which clue points to which tool. No
  hashing, sorting or binary search in any solution (later modules).
- Problems (position: slug): 801 cheapest-k-day-pass (blank-file), 802 balanced-attendance-prefix, 803
  row-col-total-match, 804 union-distinct-sorted-lists (L1); 805 longest-mountain-stretch, 806
  farthest-cheaper-earlier-day, 807 all-stretch-totals-sum, 808 stretch-peak-in-band-count, 809 k-switch-flips-all-on,
  810 product-without-own-mod, 811 shortest-k-different-crops, 812 cheap-k-square-plots (L2).
- cheapest-k-day-pass is close to prefix-sums' best-k-day-stretch (smallest instead of largest k-window, earliest
  start on ties, other story); kept on purpose as review.
- cheap-k-square-plots' C++ TLE brute is only 3.2–3.8x (g++ makes the addition loop fast; Java was 1.5x); its 250×250
  overflow test is not meant to be slow. longest-mountain-stretch's TLE wrong is O(n^3) because the O(n^2) walk was
  only about 2x; the walk is the editorial's `### Better`. cheap-k-square-plots also has a real `### Better`.
- 900 KB cap: union-distinct-sorted-lists, longest-mountain-stretch, farthest-cheaper-earlier-day,
  row-col-total-match and cheap-k-square-plots keep their limits with short numbers in the longest tests (gen.py says
  so); balanced-attendance-prefix n ≤ 8·10^5; product-without-own-mod n ≤ 5·10^4 so the output fits.
- Story additions beyond the plan: balanced-attendance-prefix has an `L` (no class) letter; farthest-cheaper-earlier-day
  counts the same day as no loss. JavaScript references of all-stretch-totals-sum and product-without-own-mod use BigInt.
- Lesson: dry run `check.code` is "3/4" (section index / code block index, read from matrix-patterns' "7/0"; please
  confirm). The 32-bit prefix value 552894464 in the traps program is produced in C++ by an explicit mod 2^32, not by
  real overflow (undefined). The hands-on starter passes 2 of 15 tests (the k = 0 all-cut ones expect 0).
- Older-chapter warnings seen in the S4 `--no-run` pass (not errors): prefix-2d lesson quiz 5 Hinglish options equal the
  English (they are code/numbers), two dry-run labels and one end caption with different digit sets, one Hinglish
  editorial 4 words under target. To tidy in a later pass.

### hashing-patterns (chapter 10; module "Hashing patterns", positions 0–16)

- Problems (position: slug): 1 tiffin-pair-earliest (blank-file), 2 matching-jersey-pairs, 3 shared-stickers-count, 4
  shortest-span-max-frequency, 5 equal-row-column-pairs, 6 poster-words-from-clippings, 7 same-route-groups, 8
  mirror-word-pairs, 9 matching-domino-pairs, 10 common-step-size (L1); 11 sum-divisible-pairs-count, 12
  aligned-lamp-posts-pairs, 13 three-stall-budget-count, 14 best-pair-same-digit-sum, 15 xor-partner-pairs, 16
  cipher-shift-families (L2).
- Limits changed from the plan so the traps work: three-stall-budget-count n ≤ 4000 (at 3000 the O(n^3) C++ brute was
  only 2.4x); best-pair-same-digit-sum a[i] ≤ 2·10^9 (so a pair sum breaks int); sum-divisible-pairs-count allows
  negative values (negative `%` is the trap); aligned-lamp-posts-pairs: several lamps may hang on one pole (duplicates).
- C references use sorting / binary search / a small open-addressing table where other languages use a map (C has no
  map); the editorials say so. poster-words-from-clippings' C reference is 262 ms on the largest test (over a quarter
  of 1 s; a timing warning, not an error).
- equal-row-column-pairs: the largest input is 900,004 bytes (cap 921,600); its O(n^3) compare is fast enough in C/C++
  at n ≤ 400 (L1, stated in the editorial). poster-words-from-clippings is word-based; S2 poster-letter-budget is
  letter-based.
- matching-domino-pairs' dry run has no map layer (tuple keys; unsure the trace renderer shows them). Lesson: the map
  layer of its frames@1 dry run reuses the `vars` layer type; section 2 hints the XOR complement used by problem 15.
- matching-domino-pairs' Hinglish visual missed its `view` ids (the lane's parity tool did not catch it; the validator
  did); fixed before push.

### prefix-sum-with-hashmap (chapter 11; module "Hashing patterns", positions 100–115)

- Problems (position: slug): 101 longest-zero-total-stretch (blank-file), 102 equal-vowel-consonant-stretches, 103
  first-stretch-hitting-k (L1); 104 longest-target-stretch-signed, 105 longest-even-team-line, 106
  stretches-divisible-by-k, 107 longest-divisible-stretch, 108 equal-odd-even-stretches, 109 xor-target-stretches, 110
  target-sum-rectangles, 111 longest-good-mood-stretch, 112 smallest-cut-for-fair-share, 113 count-equal-three-letters
  (L2); 114 longest-all-even-letters, 115 rearrange-to-palindrome-substrings (L3).
- target-sum-rectangles limits changed from the plan: n ≤ 30 rows, m ≤ 5000 (at 120×120 the O(n²m²) brute ran in
  0.05 s; now 4.6x). longest-even-team-line also prints the 1-based start (earliest on ties).
- 106 and 107 share a generator design and most literal edge tests (count vs longest). 107's random answers are
  usually close to n; short answers come from literal and boundary/anti tests.
- C references avoid a hash map (sorting, offset arrays or a small open-addressing table); 105's C++/Java use an
  offset array too (the balance stays in −n..n), explained in an extra `###` subsection of its editorial.
- 113 and 114/115 Python references pack keys into ints (tuple keys may not serialise in the trace runtime).
- Lesson: worked example 1 is the "count total k" idea of S3 subarray-sum-count (a comparison demo, other story and
  numbers). Section 9 says `seen.put(0, 1)` does not compile for a `HashMap<Long,Integer>` (true: 0 boxes to Integer;
  not run). Lesson item.json is 1.6 MB because the big hands-on tests are inline (hashing-patterns' is 2.3 MB).

### hash-set-tricks (chapter 12; module "Hashing patterns", positions 200–213)

- Problems (position: slug): 201 longest-consecutive-roll-numbers (blank-file), 202 distinct-cells-on-walk, 203
  first-revisit-on-walk, 204 next-number-present-count (L1); 205 run-after-one-new-card, 206
  most-stalls-in-one-line-of-sight, 207 distinct-directions-between-posts, 208 close-readings-nearby, 209
  four-corner-plots, 210 digit-square-loop, 211 distinct-value-pairs-target, 212 repeated-tune-phrases, 213
  in-two-of-three-registers (L2).
- **Please confirm:** digit-square-loop uses the middle-square rule (next = x·x / 10^(w/2) mod 10^w), not the sum of
  squared digits: S1 happy-number-steps already uses that story, and its chains are about 20 steps (no brute could
  TLE). Same slug and idea (steps to a repeat, loop length, first-seen map).
- Limits: longest-consecutive-roll-numbers and next-number-present-count n ≤ 10^5, most-stalls-in-one-line-of-sight
  n ≤ 10^5 (900 KB cap); the longest tests use short numbers (gen.py says so).
- TLE margins: a few big tests sit under 3x (distinct-value-pairs-target 1.8x on its full-size-number test,
  repeated-tune-phrases anti-303 1.1x, four-corner-plots anti-2 1.9x — aimed at WA wrongs); every L2 has other big
  tests at 3x or more. repeated-tune-phrases has a real `### Better` (a set of substring strings) that also passes.
- distinct-directions-between-posts: C++ reference uses sort + unique (the lesson's "sort beats hash" case); the C and
  C++ references take 403 / 298 ms (over a quarter of 1 s: timing warnings, not errors); Python about 1.0–1.3 s of 3 s.
- No int-overflow wrong in close-readings-nearby and distinct-value-pairs-target (no value can pass 2^31 − 1 there or a
  wrapped key cannot match); the editorials say so.
- References in 202 and 204 keep an extra counter only so the dry run shows both branches.
- Lesson: frames@1 dry-run frames are checked only by the lane's build script (no frames@1 check in the validator yet).
  Worked example 3 Part B teaches problem 208's bucket idea (prints only YES/NO). Java worked example 2 uses a `record`
  (Java 16+).

### string-interview-patterns (chapter 13; module "Hashing patterns", positions 300–316)

- Problems (position: slug): 301 ledger-line-number-sum (blank-file), 302 anagram-roll-call, 303 parcel-label-decoder,
  304 ration-card-number-check (L1); 305 longest-mirror-chant, 306 mirror-pieces-count, 307 pack-and-unpack-messages,
  308 meter-reading-parser, 309 anagram-shelves, 310 app-version-compare, 311 bill-expression-total, 312
  front-letters-to-mirror, 313 most-said-word-in-speech, 314 snake-rows-banner (L2); 315 distinct-mirror-words, 316
  mirror-word-couples (L3).
- Limits changed from the plan: distinct-mirror-words n ≤ 4000 (at 3000 the O(n^3) brute was only 2.3–4.3x);
  mirror-word-couples caps each word at 200 letters (the O(L²)-per-word method; the editorial gives the O(L) follow-up).
- front-letters-to-mirror has no TLE wrong: the natural brute is already O(n²) and fast at n ≤ 5000 (stated in the
  editorial; a third WA wrong instead).
- app-version-compare builds on S2 strings-basics/version-compare (same basic idea; new story, 30-digit parts, many
  leading zeros); the editorial says so.
- Python references of longest-mirror-chant and mirror-pieces-count compare 32-letter slices before the per-letter
  loop (a plain loop was 2.65 s of 3 s on 5000 equal letters); the editorials explain it. Other languages use the plain
  loop.
- Line-based input: meter-reading-parser (Java reads with BufferedReader.readLine, not `In`), bill-expression-total,
  most-said-word-in-speech (largest input 888,925 bytes, close to the cap), mirror-word-couples (an empty line is the
  empty word). The judge trims trailing blank lines, so parcel-label-decoder's empty last word shows only in the count.
- meter-reading-parser's TLE wrong is Java (BigInteger, then clamp); there is no natural slow C++ version.
- ledger-line-number-sum: the Python `int()` wrong passes all samples; only the underscore tests catch it (on purpose).
- Two C++ references (the anagram problems) take 253–267 ms, just over a quarter of 1 s (timing warnings).
- app-version-compare and meter-reading-parser had empty Hinglish `view` lists (validator caught it; fixed). The lane's
  parity tool now flags an empty Hinglish view when the base has layers.

### elementary-sorts (chapter 14; module "Sorting thinking, binary search and the basics of greedy", positions 0–12)

- First S4 chapter with L0 problems. L0 as lanes C2/C3: `difficulty: "easy"`, `rating: 800`, editorial
  `target_words: 1000` with both `### Brute force` and `### Optimal` (the validator needs both); for "simulate the
  sort" tasks the editorials say plainly that brute and optimal are both O(n²) simulations.
- Problems (position: slug): 1 selection-pass-printout (blank-file), 2 bubble-swap-tally, 3 insertion-shift-tally, 4
  bubble-rounds-early-stop, 5 first-step-down-index, 6 selection-swap-log (L0); 7 stable-result-check, 8
  zeros-before-ones-swaps, 9 register-after-k-insertions, 10 nearly-sorted-roll-sheet, 11 after-k-bubble-rounds, 12
  smallest-window-to-sort (L1).
- **Owner decision:** bubble-swap-tally and insertion-shift-tally both equal an inversion count, which S3
  count-inversions-small asks directly (n ≤ 3000). Kept with sort-specific framing and stories; the editorials link
  them. Drop or keep?
- bubble-rounds-early-stop's reference uses a formula (1 + the most strictly larger items before any item), checked
  against the simulation on 20,000 random lists; brute.py is the simulation. An interview follow-up states an
  O(n log n) way without proof.
- nearly-sorted-roll-sheet n ≤ 10^5 (distinct roll numbers under the 900 KB cap); its validator checks the "at most k
  places" promise exactly; library sort also passes (stated). after-k-bubble-rounds' Python reference does each round
  with accumulate(max)/map(min) (a plain loop is too slow in Python); explained as "the carry view".
- smallest-window-to-sort uses assembly heights (S5 inversion-count-basic has a coaches story); it has a real
  `### Better` (compare with a sorted copy).
- Lesson: section 4 / quiz 6 claim "at most k places away ⇒ each item in at most k inversions with later items ⇒
  O(n·k)", checked by brute force up to n = 8, no formal proof. The interview answer points to the later
  merge-sort-and-inversions chapter. The hands-on task is C++ only.

### counting-sort-and-sort-thinking (chapter 15; module 3, positions 100–114)

- Problems (position: slug): 101 exam-marks-counting-sort (blank-file), 102 gaps-in-ticket-series, 103
  dense-rank-scoreboard, 104 widest-gap-between-posts, 105 equal-weight-cart-pairs, 106 consistency-badge-level, 107
  sort-by-menu-order, 108 meeting-point-on-road (L1); 109 widest-gap-bucket-method, 110 k-lightest-parcels-positions,
  111 crowd-order-numbers, 112 strongest-triangle-frame, 113 unique-jersey-increments, 114 laddoo-for-children (L2).
- **Please confirm:** strongest-triangle-frame adds q customers (each may use only sticks ≤ x) because the plain task
  is S3 problem-solving-framework/triangle-from-sticks; same slug and idea, now a (value, index) sweep.
  meeting-point-on-road is the unweighted version of S5 quick-sort-and-quickselect/weighted-median-meeting-point
  (different story); keep both?
- Limits: k-lightest-parcels-positions n ≤ 10^5 (so k = n positions fit the output cap); equal-weight-cart-pairs
  weights ≤ 2·10^9 (so a Java int pair sum can wrap); longest tests use short numbers (gen.py says so).
  gaps-in-ticket-series adds "missing ≤ 10^5" (its validator enforces it); the brute also passes there (stated).
- widest-gap-between-posts has no int-overflow wrong (the largest gap 2·10^9 fits in int); an n = 1 crash (Java RE)
  instead. exam-marks-counting-sort's dry run shows a 101-cell count array (wide in a renderer?).
- unique-jersey-increments uses a hostel-room story (hashing-patterns has "Jersey numbers that clash").
- Timing warnings (not errors): five C/C++ references at 251–287 ms on the largest tests (over a quarter of 1 s;
  input reading of 2·10^5 numbers).
- Lesson: the pigeonhole largest gap is shown as a hand table (problem 109 has the code); hands-on n ≤ 10^4.

### binary-search-basics (chapter 16; module 3, positions 200–216)

- One template for the whole chapter (the lesson's): closed `lo..hi`, `while (lo <= hi)`, `mid = lo + (hi - lo) / 2`;
  "first true" with an answer variable (`ans = mid; hi = mid - 1`), "last true" with `lo = mid + 1`. Every reference
  in all 5 languages uses it (12 problems were rewritten to it after first drafts used the half-open form); each
  editorial mentions the half-open `lo < hi` form once as an aside. The next chapter (binary-search-boundaries) should
  keep this style.
- Problems (position: slug): 201 roll-number-lookup (blank-file), 202 search-probe-count (L0; states the lesson's
  exact template and probe count); 203 best-bid-under-budget, 204 first-faulty-bulb-batch, 205 nearest-bus-stop, 206
  floor-square-root, 207 exact-cube-check, 208 first-second-crossing-target, 209 roll-matches-seat, 210
  mountain-peak-index, 211 missing-roll-in-sequence, 212 next-letter-on-board (L1); 213 kth-of-two-sorted-lists, 214
  rotated-shelf-search, 215 flattened-grid-search, 216 k-closest-stalls (L2).
- Planned 203/204/208/209 were replaced before writing: S3 library-algorithms-and-utilities already has
  insertion-point-queries, range-count-sorted, sorted-count-lookup and target-day-prefix.
- Changes from the plan: kth-of-two-sorted-lists queries also give a, b (front parts of each list), because with two
  fixed lists one merge answers everything; rotated-shelf-search and flattened-grid-search q ≤ 2·10^5 (at 10^5 the
  per-query scan was only 3.4x); k-closest-stalls sum of k ≤ 10^5 (one boundary output is 890,910 bytes);
  first-faulty-bulb-batch is multi-test (the editorial says reading is O(n) anyway and argues by the number of checks);
  exact-cube-check sample 1 is 8 -8 7 (12 dry-run frames).
- flattened-grid-search lists the staircase walk (a correct method) as a TLE wrong: on a 1-shelf rack it is a full
  scan; drop it if a correct method must not be listed as wrong.
- missing-roll-in-sequence: Java's 32-bit sum is right by luck for some n; only the n = 46341 / 65536 / 70000 tests
  catch it (keep them).
- Lesson: worked example 4 uses real main-office PIN codes (110001 New Delhi, 800001 Patna, …); please check. The dry
  run's array frames carry `pointers` (lo, hi, mid), accepted by the validator but not deeply checked. The spec says
  worked_examples 5; the lesson has 4 plus the dry-run program.
- Timing warnings (not errors): three C references at 270–323 ms on the largest tests (over a quarter of 1 s).

### binary-search-boundaries (chapter 17; module 3, positions 300–320)

- Same single template as chapter 16 everywhere (closed `lo <= hi`, answer variable for first/last true); the
  half-open form appears at most once per editorial as an aside.
- Problems (position: slug): 301 first-and-last-roll-call (blank-file), 302 rotation-count-of-roster, 303
  last-affordable-day, 304 doubling-search-probes (L1); 305 rotated-repeats-exist, 306 hill-road-milestone, 307
  kth-missing-token, 308 rotated-floor-ceil, 309 wide-gap-pairs-count, 310 farthest-stop-on-pass, 311
  register-span-between-names, 312 first-tall-enough-pole, 313 names-starting-with, 314 rate-card-on-date, 315
  admission-cutoff-ties, 316 which-slot-is-booked, 317 cheapest-hall-for-guests (L2); 318
  median-of-two-shelves-segments, 319 kth-across-three-counters, 320 hilltop-in-terrain-grid (L3).
- **Please confirm (changed from the plan for depth or so the slow idea can TLE):** 318 also prints how many picked
  packets have the median price; 319 queries take prefixes p1, p2, p3 of the three lists (with k-only queries one merge
  answers everything); 320 answers q strips of columns (with one grid, reading is already O(nm)); 316 gives bookings as
  start + length (so the scan can reach 3x under the cap).
- Thin TLE margins (all ≥ 3x on the tests aimed at them): which-slot-is-booked 3.4x, first-tall-enough-pole 3.5x,
  rate-card-on-date 3.7x (its random_large uses a "half" mode: half the asked days are 1..99). 306's 3x margin is on
  the anti tests only (in-range tests 2.1x). kth-missing-token's TLE wrong counts up the number line (a per-query list
  scan cannot reach 3x under the cap); its Java int wrong is RE (parseInt on 10^12), plus a WA edge test.
- 302: the O(n) scan also passes (reading is O(n)); stated. 304's rating 1200 is for the exact probe counting (the
  stopping line is looked at twice, on purpose, as the statement says). 309's interview follow-up points to
  two-pointers' stall-pairs-far-apart (a different task: max matching, not counting).
- Lesson: about 5,200 words against 2,450 (s09, the recap table, is the easiest cut); it teaches the ideas of 302, 305
  and 318 on purpose; the hands-on (count of steps ≥ h in a bitonic array) is near 306's setting but asks a count.
- Timing warnings (not errors): five C references at 257–363 ms on the largest tests.

### greedy-basics (chapter 18; module 3, positions 400–418)

- Every editorial breaks at least one tempting wrong greedy with a small counter-example and proves the right one
  (exchange or "stays ahead"); every problem has that wrong greedy as a WA wrong solution. No heaps (S5 has them).
- Problems (position: slug): 401 most-shows-one-hall (blank-file), 402 tempo-load-most-units, 403
  cheapest-pairing-of-rates, 404 chai-stall-change, 405 stepping-stones-reach-end, 406 most-balanced-slices, 407
  fuel-pump-round-trip, 408 diwali-sale-every-third-free (L1); 409 two-centre-exam-allotment, 410 fewest-hops-to-shore,
  411 kabaddi-lineup-most-wins, 412 letter-boxes-split, 413 toffees-by-rank-in-line, 414 photo-line-from-notes, 415
  zigzag-rally-longest, 416 distinct-count-sweets-box, 417 token-power-game (L2); 418 laundry-order-least-waiting (L3).
- **Owner decision:** laundry-order-least-waiting's core (order jobs to minimise the sum of w × finish time) already
  exists as S3 sorting-with-comparators/weighted-job-order (total mod 10^9+7) and S5
  ladder-1200-1400/tailor-orders-least-fine. Ours adds the order with a dictionary-order tie rule, w = 0 and the exact
  64-bit total. Keep as the chapter's L3, or replace?
- most-shows-one-hall is activity selection with the chosen list printed (S5 intervals/cricket-nets-fewest-cancels
  is the "fewest to cancel" count of the same idea); its editorial names "fewest clashes first" as wrong without a
  counter-example (the lesson has one, the 11-talk case).
- distinct-count-sweets-box takes n kind counts as numbers (up to 10^9) instead of a string's letter counts: with 26
  letters the slow one-at-a-time idea cannot TLE; the string version is a follow-up in the editorial.
- photo-line-from-notes: the intended answer is already O(n²) at n ≤ 2000, so its TLE wrong is the n! try-every-order
  brute; it is near S3 insert-at-positions (a plain simulation in a photo line), but here the order is rebuilt
  greedily. two-centre-exam-allotment has a real `### Better` (the DP); laundry-order-least-waiting too (O(n²) insertion).
- Lesson: about 4,900 words against 2,400; section 6 shows pairing shapes near 403 and 411 (worked differently); coin
  systems appear only as "where greedy fails" (S1 fewest-coins-greedy is the task).
- Timing warning (not an error): one C reference at 427 ms on its largest test.

### binary-search-on-answer (chapter 19; module 3, positions 500–523)

- Same single template (closed `lo <= hi`, answer variable); every editorial states the decision question, proves
  monotonicity, justifies lo/hi and gives log(range) × check. Each problem has a wrong with a bad lo/hi, an overflow in
  the check or a wrong check, plus a "try every x" TLE wrong (L2/L3).
- Problems (position: slug): 501 mango-eating-speed-for-guests (blank-file), 502 tempo-capacity-in-d-days, 503
  ration-packet-size (L1); 504 chapter-split-for-k-readers, 505 stall-spacing-for-cows, 506 marigold-garlands-by-day,
  507 kth-in-times-table, 508 kth-closest-height-gap, 509 equal-rope-pieces, 510 ladoo-batch-by-time, 511
  raise-lowest-wall, 512 sweet-boxes-split-k-times, 513 local-train-speed-on-time, 514 new-poles-shortest-gap, 515
  fair-share-of-chikki-bar, 516 nth-lucky-ticket-a-or-b, 517 level-the-grain-sacks, 518 kth-cheapest-combo-meal (L2);
  519 raise-the-middle-marks, 520 kth-in-sorted-price-grid, 521 letters-erased-still-hidden, 522
  torches-for-night-patrol, 523 p-pairs-closest-heights (L3).
- **Please confirm (changes from the plan or overlaps):** 520's grid rows are given as formulas s[i] + (j−1)·d[i]
  (an explicit grid under the 900 KB cap is small enough that sorting all cells passes); 518 is the same task as S5
  canteen-kth-cheapest-combo (heap, k ≤ 2·10^5) but with k up to 10^10 (a heap cannot work) and a tie count; 523's plain
  task is S3 cf-800-archetypes/sort-and-pair-heights, so only p of n are paired (choosing who stays out); 522 and 519
  add q queries (O(log n) checks with prefix sums); 504 also prints the split with a tie rule; 503 adds -1 and 64-bit.
- Pairs that share a check (by the plan): 501/503 (Σ ceil(a/s) ≤ budget) and 502/504 (minimise the largest block).
- 513 reads H as text into whole hundredths (no floats); `constraints_structured` types it "float" with 2 decimals
  enforced by the validator. 522 and 519 use bisect/lower_bound for the inner search in Python/C++ (the outer search
  is the template); Java, C and JS write it by hand.
- Editorials quote outputs of overflowing wrongs seen on this machine (C++ one is UB; the editorial says so).
- Lesson: about 5,000 words against 2,400; its interview Q&As restate the ideas of 501, 504 and 505 without stories.

### dohraao-hashing-and-search (chapter 20; module 3, positions 600–612)

- A mixed revision chapter: hashing, sorting, binary search and greedy, with the technique never named in a statement.
- Problems (position: slug): 601 least-frequent-badge (blank-file), 602 one-swap-to-sorted-shelf, 603
  same-sweets-two-boxes, 604 cube-tower-height (L1); 605 stretches-averaging-target, 606 name-boards-from-letter-stock,
  607 kth-free-locker, 608 streak-with-k-sick-leaves, 609 matching-letter-tiles-pairs, 610 crate-pairs-divisible-loads,
  611 trim-k-outliers, 612 oven-batches-with-cooldown (L2).
- **Please confirm (changes from the plan or overlaps):** 609 counts (A child, B child) pairs whose tiles together
  make a prize word t (plain cross-list anagram pairs is S4 anagram-roll-call summed); 611 reads a log of (reading,
  count) lines with N up to 2·10^14 (the plain task is S4 min-diff-k-students); 607 is close to S4 kth-missing-token
  but unsorted with repeats and values up to 10^18; 608 extends longest-consecutive-roll-numbers /
  run-after-one-new-card to a budget of k.
- TLE margins: 608's O(m²) brute is about 5.5× on the largest test (the thinnest); 610's greedy brute is just over 3×
  on random_large-1 and >10× on the anti tests. 608's largest input is 906 KB (under the cap). In 608, 610 and 611 every
  value fits in int (the editorials say so), so they have no int-overflow wrong.

### bit-manipulation-basics (chapter 21; module "Bits and the basics of maths", positions 0–16)

- Problems (position: slug): 1 switch-panel-bit-check (blank-file), 2 lamp-row-toggle (L0); 3 extra-parcel-code, 4
  next-power-of-two-crates, 5 lowest-lit-bulb, 6 flip-count-between-codes, 7 highest-bit-of-ids, 8 flip-bit-range-mask,
  9 signed-pattern-reader, 10 swap-neighbour-bits, 11 mirror-32-bit-code, 12 common-feature-flags (L1); 13
  thrice-seen-but-one, 14 range-and-of-days, 15 set-bits-up-to-n, 16 best-and-pair (L2).
- Every statement numbers bits from 0; every 64-bit editorial shows `1LL`/`1ULL` (C++) and `1L` (Java) and why.
  Each problem has an int-shift or 32-bit-builtin wrong. The L1 brute forces (≤ 64 steps per query) are fast, and
  the editorials say so; only the L2s have TLE wrongs (13: O(n²) about 4×; 14 ≥ 5×; 15 and 16 ≥ 6×).
- Limits trimmed for the 900 KB cap: q ≤ 4·10^4 in 2 and 4, n ≤ 2·10^4 in 3, q ≤ 10^4–5·10^4 in 5–11 and 15; 13 and
  16 use short numbers in their largest tests (written at the top of gen.py).
- **Please look at:** 15 extends S1 ones-in-binary-total (loop, small n) to N ≤ 10^15 with queries and a new story;
  3's overflow wrong uses 32-bit sums (a wrapping 64-bit sum difference gives the right answer, which the editorial
  explains); the lesson's worked example 4 prints x & −x and the highest bit for fixed values (close to 5 and 7);
  its XOR section and one interview answer hint at counting bits mod 3 (13) and splitting two single numbers (the
  next chapter); two lesson programs rely on GCC for `>>` on negatives and `(signed char)0xF0` (C++20 guarantees
  them; the text says so). 15's C reference takes 295 ms of 1 s (a validator warning: over 25% of the limit).
- `constraints_structured` in 1, 2, 5 and 13 holds ±9223372036854775807 as JSON numbers (JS reads them rounded;
  the validator accepts them, as in earlier 10^18 items).

### bitmask-subsets-and-xor-tricks (chapter 22; module 4, positions 100–115)

- Problems (position: slug): 101 menu-mask-decoder (blank-file), 102 range-xor-of-readings, 103 xor-from-l-to-r, 104
  submask-listing (L1); 105 tiffin-pack-best-taste, 106 xor-pair-sum-total, 107 stretches-with-even-xor-bits, 108
  or-sum-of-stretches, 109 best-and-of-k-picks, 110 gray-code-seat-order, 111 panel-switch-fewest-presses, 112
  xor-of-every-stretch, 113 closest-xor-pair (L2); 114 distinct-or-of-stretches, 115 shortest-stretch-or-at-least-k (L3).
- No binary trie, SOS DP or bitmask DP (later stages; one-line forward pointers only). 105 uses the module's closed
  binary-search template.
- **Please confirm (overlaps and changes from the plan):** 107 was planned as "count stretches with XOR k", which is
  already S4 prefix-sum-with-hashmap/xor-target-stretches; it became "stretches whose XOR has an even number of set
  bits" with range queries. 102's plain task is S4 prefix-sums/xor-range-locks; the twist (also print the XOR of the
  rest) is thin — keep, or swap for another task? 109 generalises best-and-pair (k = 2, with a count) to any k. The
  lesson recaps prefix XOR from prefix-sums / prefix-sum-with-hashmap, and its hands-on task (count subsets with sum
  divisible by k) is close in spirit to S5 budget-window-subsets.
- Limits raised so the TLE brute is ≥ 3×: 106 n ≤ 1.5·10^5 (answer < 6.05·10^18, proved), 108 n ≤ 1.3·10^5 (the
  largest n whose answer fits in signed 64-bit), 104 q ≤ 2·10^4. Largest tests use short numbers where the 900 KB cap
  needs it (gen.py says so). 103's Java wrong expects RE (Integer.parseInt on 10^18).
- Validator warnings: 105's and 115's C++ references take about 250 ms of 1 s (over 25%; the machine was busy with
  other runs).

### number-theory-basics (chapter 23; module 4, positions 200–216)

- Problems (position: slug): 201 prime-count-queries (blank-file), 202 spf-factor-lines, 203 divisor-count-and-sum, 204
  gcd-after-removal, 205 lcm-of-list-or-big, 206 sieve-primes-factorize-big, 207 reduced-fractions-up-to-n, 208
  odd-divisor-numbers-in-range, 209 largest-common-step, 210 prime-gap-largest (L1); 211 segmented-prime-count, 212
  max-gcd-pair, 213 divisor-count-sum-to-n, 214 factorial-divisible-power, 215 square-product-pairs, 216
  exactly-k-prime-factors (L2).
- S1–S3 already hold the plain prime / divisor / gcd tasks, so every problem here needs a sieve, a precomputation, many
  queries or values up to 10^12–10^18. No modular arithmetic (next chapter), no Möbius.
- **Please look at (overlaps):** 206 factorizes up to 200 numbers ≤ 10^12 by the sieved primes only (one-number versions
  are S1 count-divisors-fast and S2 largest-prime-factor); 207 is Σφ up to 10^6 with queries (the n ≤ 2000 pair counts
  are S1 coprime-pairs-count and S2 coprime-pairs-up-to-n); 214 generalises S2 trailing-zeros-factorial (m = 10) to any
  m ≤ 10^12; 208's story is the classic toggling-lockers puzzle told in our own words.
- Limits set for Python (reference under half its limit) and the 900 KB cap: 201 n ≤ 10^6; 203 x ≤ 2·10^5 (the
  multiples walk in Python takes about 3.9 s at 10^6); 206 q ≤ 200; 207 q ≤ 5·10^4; 208 q ≤ 10^4; 210 q ≤ 5·10^4;
  212 and 215 n ≤ 10^5; 213 q ≤ 10; 216 q ≤ 5·10^4. Largest tests use short numbers where needed (gen.py says so).
- C++ trap found while writing: a function named `legendre` is ambiguous with C++17 `std::legendre` under `using
  namespace std`; the lesson teaches it and 214 calls its helper powerInFactorial.
- Validator warning: 202's C reference takes 318 ms of 1 s (over 25%).

### modular-arithmetic-and-fast-power (chapter 24; module 4, positions 300–314)

- Problems (position: slug): 301 mod-ledger-ops (blank-file), 302 sum-of-squares-mod, 303 power-with-digit-exponent, 305
  last-digits-of-power, 306 mulmod-big-modulus, 307 vowel-passwords-count (L1); 304 geometric-sum-mod, 308
  power-tower-mod-prime, 309 fair-share-fraction-mod, 310 ncr-mod-prime-queries, 311 fibonacci-at-huge-n, 312
  repeated-squaring-steps, 313 divisor-sum-from-factorization, 314 stretch-product-queries-mod (L2).
- S1–S3 already hold plain a^b mod p (S2 fast-power-big, e ≤ 10^18), n! mod p and Fibonacci mod p for n ≤ 10^6, so this
  chapter goes to: exponents as digit strings (303), Fermat inverses (302, 304, 309, 313, 314), exponent reduction mod
  M − 1 (303, 308, 312), mulmod for m ≤ 10^18 (306), matrix power (311), factorial tables for nCr (310). MOD is always
  the literal 1000000007; every editorial says why each product cannot overflow. Extended Euclid / CRT / Lucas are
  forward pointers only.
- **Please look at:** 311 extends S1 fibonacci-mod (n ≤ 10^6, loop) to n ≤ 10^18 with queries; 310 is the mod-p version
  of S2 ncr-team-pick (n ≤ 60, no mod) for n ≤ 10^6; 314 differs from S4 product-without-own-mod by needing an inverse.
- Limits raised so the edge cases exist: 304 r ≤ 10^18 (with r ≤ 10^9 only r = 1 is ≡ 1 mod M), 308 a ≤ 10^18 (a ≡ 0
  mod M needs a ≥ M), 313 p ≤ 10^18 (a prime ≡ 1 mod M, and p = M, need it; the validator uses Miller–Rabin). Lowered
  for the 900 KB cap: 301 q ≤ 4·10^4, 310 q ≤ 5·10^4, 311 and 312 q ≤ 2·10^4; 309 and 314 use short numbers in their
  largest tests (gen.py says so).
- Python references use the built-in pow where allowed (the editorials teach the loop); 311's Python reference is the
  slowest at about 0.9 s of 3 s.

### constructive-basics (chapter 25; module 4, positions 400–414)

- Problems (position: slug): 401 no-fixed-point-order (blank-file), 402 far-apart-neighbours, 403 distinct-sum-target,
  404 spaced-ones-string, 405 palindrome-from-letter-counts, 406 zero-sum-distinct-values, 407 array-with-mex-k, 408
  coprime-seat-pairs (L1); 409 k-inversions-order, 410 runs-binary-string, 411 order-from-prefix-maxima, 412
  k-distinct-gaps-order, 413 odd-sum-blocks-split, 414 diverse-gcd-grid (L2).
- Every problem accepts any valid answer through a custom `checker.py` (the S3 any-valid-split shape): it decides
  feasibility from the input, checks every token and rejects extra or missing output. Each problem has near-miss wrongs
  (a repeated or out-of-range value, -1 when an answer exists, an answer when -1 is right) so the checker is exercised.
  Literal sample outputs equal the reference's (the validator requires it); each sample-3 explanation names another
  valid answer, against the "must match the sample" habit.
- **Please confirm before launch:** DSA-CP §15 row 11 says the runner's custom checker still needs a live check
  (packages/runner/src/judge0.ts has a custom branch with tests). These 14 problems depend on it.
- **Please look at:** 403 differs from S3 build-yes-array by the 10^9 value cap and the upper bound; 413 differs from S3
  odd-sum-split (2 groups, not contiguous); 405 is near S2's palindrome check but takes counts and accepts any
  palindrome; 408's twist (two friends fixed in one team) has the rule "gcd(x, y) = 1 and x + y odd", checked against
  the brute for every n ≤ 6. Classic contest constructions, own stories and tests.
- Limits: 409 n ≤ 10^5 (2·10^5 would be about 1.3 MB of output); 403 and 413 use short answers/values in their n = 10^5
  tests (gen.py says so). Thinnest TLE margin: 411 at about 4.3×.

### hashing-pitfalls (chapter 26; module 4, positions 500–506)

- Problems (position: slug): 501 same-count-registers (blank-file), 502 grid-point-key-lookup (L1); 503
  most-common-token-anti-hash, 504 pair-sum-count-anti-hash, 505 window-distinct-anti-hash, 506 duplicate-segments-count
  (L2). The counting ideas are familiar (each editorial names the earlier problem); the tests and wrongs make the trap
  the point: Java Integer `!=` on counts ≥ 128 (501), colliding composite keys (502, 506), anti-hash tests (503–505).
- **Anti-hash tests depend on gcc's libstdc++.** On this machine's g++ 13.3 (-O2) the bucket count runs …, 42043, 85229,
  172933, …; the 900 KB cap allows about 78,000 keys, so the map sits at 85229 buckets and the anti tests use multiples
  of 85229 (reserve(78000) gives 78779, used by 503's anti-5). Plain unordered_map wrongs take 4.9–30 s against 1 s; the
  splitmix64 references take under 45 ms. **Please check on the runner image:** if its libstdc++ uses a different prime
  list, these anti tests lose their bite (the problems still judge correctly; only the TLE wrongs would pass). The
  lesson's measured example prints the bucket count (172933 for its 85,500 keys) in its expected output, so that code
  block would also fail on a different libstdc++.
- Limits for the 900 KB cap: 501 n, m ≤ 10^5; 502 n, q ≤ 5·10^4 (short coordinates in the largest tests).

### stress-testing (chapter 27; module "Contest skills I and the S4 ladder", positions 0–10)

- Problems (position: slug): 1 coin-greedy-counterexample (blank-file), 2 compare-two-outputs, 3 floor-and-ceil-mean, 4
  seeded-generator-stats (L1); 5 longest-stretch-sum-at-most-s, 6 closest-pair-on-circle, 7
  delete-one-strictly-increasing, 8 days-between-far-dates, 9 shortest-first-vs-best, 10 equal-sum-one-swap (L2; 10 has
  a custom checker).
- Every wrong solution is a tempting one that passes all 3 samples and fails a hidden test (its `why` says which).
  Every editorial has "How a stress test finds it": a seeded generator, the brute, a compare loop in C++ and Java, and
  the shrunk failing test for each wrong — the seeds and failing tests quoted come from real runs. Editorials also say
  plainly that small random tests cannot find overflow, and give the limit test instead.
- The lesson says the Studio stress mode is planned, not built (DSA-CP §15 row 3), and teaches the local 3 files + compare
  loop. Its runnable examples use a tiny shared LCG (so C++ and Java print the same), with a Note to use mt19937 /
  Random in real stress tests.
- **Please look at:** 5 is near S4 sliding-window-variable/shortest-sum-at-least-with-negatives (both have negatives;
  5 is the longest stretch with sum ≤ S, prefix maximum + binary search); 1 twists S1 fewest-coins-greedy (find where
  greedy breaks; Kozen–Zaks bound proved and brute-checked); 2's inputs contain trailing spaces at line ends and an
  empty last content line — please check the importer keeps them; 9's samples all answer YES (a NO sample would expose
  a tempting wrong), the NO case is in the hints, editorial and hidden tests.
- Limits changed: 3 |a[i]| ≤ 10^12 (at 10^9 a double never floors wrong, so the float wrong could not fail); 7 n ≤ 10^5;
  4 dropped the planned range-overflow wrong (the width fits in int). The largest tests use short numbers where the
  900 KB cap needs it (gen.py says so). 3's `divneg` generator was rewritten after the validator timed it out (it
  retried until one value could take the remainder).

### upsolving-and-practice-log (chapter 28; module 5, positions 100–108)

- Problems (position: slug): 101 review-days-schedule (blank-file), 102 mistake-category-counts, 103
  practice-window-picks, 104 upsolve-list-order (L1); 105 reviews-due-queries, 106 weakest-category-in-days, 107
  rating-stays-above, 108 upsolve-time-budget (L2). The stories are about a learner's own practice data (review days,
  mistake logs, rating band, upsolve list), so solving them also rehearses the habit. Each editorial's Common Mistakes
  files every wrong under its mistake-log category (misread / edge case / overflow / algorithm).
- Lesson: no visual (spec visual_dry_run false). Parikshaa features were checked against LEARN-V2 and PREP-TRACKER:
  revision cards and problem notes exist (the lesson says review days there come from the learner's grade, not a fixed
  1-3-7-21); the automatic mistake notebook (LV-B3) is described as planned, with a text file / spreadsheet as today's
  way. No made-up statistics (one 100-hour comparison is labelled an illustration). Worked examples use Java `record`
  (Java 16+).
- Limits for the 900 KB cap: 107 states n, q ≤ 2·10^5 but the largest tests use n = q = 1.1·10^5; 108's largest budget
  test has 8·10^4 queries; 101 keeps m ≤ 2·10^4 with short days in the largest tests (gen.py says so). 107 also has an
  O(n + 4000) table shortcut (ratings ≤ 4000), mentioned as a follow-up.

### ladder-1000-1200 (chapter 29; module 5, positions 200–230)

- The S4 ladder: 30 mixed problems, CF 1000–1200 (L2 up to 1400), topic never named in the statement or title (tags
  still name it; every item has the extra tag `ladder-mixed` for DSA-CP §15 row 8). Five writers chose the problems
  inside separate topic buckets and checked each idea against S1–S5 (each report's "why it is not a repeat" is in
  the commit history of this chapter):
  - 201–206 (prefix sums, difference arrays, Kadane, matrices): mela-drone-x-view (blank-file),
    same-house-neighbour-queries, quarter-turn-board-repaint, telegraph-retries-letter-count, whole-strip-beats-every-part,
    price-orders-in-bulletins.
  - 207–212 (two pointers, windows, in-place): equal-ends-donation-boxes, march-past-house-pattern, comic-return-evenings,
    staircase-gift-sets, three-tents-close, calm-tomato-runs.
  - 213–218 (hashing, prefix + map, strings): distinct-kite-counts, same-slope-saplings, letter-block-swaps,
    repeat-free-playlist-tail, fair-turns-stretches, one-off-plate-codes.
  - 219–224 (sorting, binary search, greedy): wagons-k-apart, tractors-into-slots, hostel-router-reach,
    houseboat-best-average, rakhi-hamper-count, camp-squads-count.
  - 225–230 (bits, number theory, mod, constructive): and-beats-xor-pairs, double-triple-equal-scores,
    same-parity-coach-split (checker), least-lcm-split, zero-and-max-sum-count, exactly-k-power-packets (checker).
- Cross-block check: no two problems share an idea; two story clashes were fixed while writing (224 moved from a
  kho-kho camp to volleyball because 225 is kho-kho; 207 moved from a goods yard because 219 is the Itarsi yard).
- **Please look at:** the lesson's difficulty is `easy` (the band is 1000–1200; the S5 ladder lesson uses `medium`);
  its `next` is S5's first lesson `recursion-tree-and-leap-of-faith`. Several ideas are classic contest shapes with
  our own stories (205 whole sum vs best proper part, 214 a[i] − i keys, 222 best average with length ≥ k by binary
  search, 228 least lcm split, 230 n as exactly k powers of two). Validator warning: one-off-plate-codes' C reference
  292 ms of 1 s. Limits trimmed for the 900 KB cap in several items (each gen.py says so).
