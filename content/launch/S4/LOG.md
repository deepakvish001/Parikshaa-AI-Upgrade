# Lane C4 log: stage S4

## Status (top; updated whenever the lane stops)

Started 30 Nov 2026, 01:21 UTC. **Stopped 30 Nov 03:40 UTC** on the coordinating session's pause request (weekly
usage 0.84; the owner wants the rest of the budget until the seven-day reset spent on putting finished content live
on staging). Exact stop point: chapters 1–3 done and pushed; nothing in progress, no uncommitted work; chapter 4
`two-pointers` (L1 10, L2 10, L3 2; module "Array techniques", positions 300+) not started. Resume scheduled for
1 Dec 2026, 01:15 UTC (seven-day reset + margin), starting with chapter 4.

- Chapters done: 3 of 29 (prefix-sums, prefix-2d-and-difference-arrays, subarrays-and-kadane)
- Problems done: 44 of 446 (validated and pushed)
- Validator (30 Nov 2026): prefix-sums 17/17, prefix-2d-and-difference-arrays 15/15, subarrays-and-kadane 15/15
  PASS (the first two lessons re-validated after their quiz options were reshuffled); one timing warning in chapter 2
  under machine load; parity 0 errors, 0 warnings; viz markers and trace stand-in 0 errors
- Notes for the owner and the coordinating session: see "Decisions" and "For the reviewer" below; one owner decision
  is open (mandi-best-trade vs S1 best-single-trade). The lane's check tools live in its session scratchpad; if a new
  session takes over, rebuild them from "How this lane checks its work".

## How this lane checks its work

The same method as lane C2 (`content/launch/S2/LOG.md`), with tools rebuilt in this lane's scratchpad (C2's were
never committed; FACTORY §4 says the parity check is not committed, so these are not either):

- Validator: `npm ci && npm run build` once, then `node scripts/content-validate.mjs <copy>` on a copy made by the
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
  both, or swap mandi-best-trade for another L1. S1 `best-streak-sum` (plain max subarray) is why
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
