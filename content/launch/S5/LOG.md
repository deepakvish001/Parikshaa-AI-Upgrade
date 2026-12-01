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

Resumed 1 Dec 2026, 01:15 UTC (after the seven-day reset); `claude/learn-v2` merged in (positions renumbered by the
integrator; validator v1.1 runs on this folder directly).

- Chapters done: 23 of 23 (S5 COMPLETE): `ladder-1200-1400` (lesson + 34), `greedy-with-sorting-and-heap` (lesson + 15), `intervals` (lesson + 15), `priority-queue-patterns` (lesson + 16), `amortized-and-recurrence-analysis` (lesson + 10), `dohraao-lists-and-stacks` (lesson + 12), `monotonic-stack` (lesson + 16), `monotonic-deque` (lesson + 13), `expression-evaluation` (lesson + 8), `queue-deque-applications` (lesson + 10), `stack-applications` (lesson + 16), `doubly-and-circular-lists` (lesson + 8), `linked-list-reversal` (lesson + 12), `linked-list-fast-slow` (lesson + 12), `linked-list-basics` (lesson + 12), `pointers-and-references` (lesson + 12), `dohraao-recursion-and-backtracking` (lesson + 12), `backtracking-with-pruning` (lesson + 16), `recursion-tree-and-leap-of-faith` (lesson + 14), `subsets-and-subsequences` (lesson + 12),
  `permutations-and-combinations` (lesson + 11), `merge-sort-and-inversions` (lesson + 11),
  `quick-sort-and-quickselect` (lesson + 9)
- Problems done: 306 of 306 (all five modules complete) (validated; chapters 1-3 merged, the rest pushed on this branch, PR #108)
- Lessons done and PASS ahead of their problems: chapters 16-18 (monotonic-stack 300, monotonic-deque 400, amortized-and-recurrence-analysis 500 (being written) in module "Stack, queue and monotonic structures")
- Being written: nothing; the lane's writing is finished. Remaining: owner review of the notes below, then merge of PR #108.
- Lane lead rule since chapter 10's lesson: commit only when the validator prints an explicit `PASS` line
- Validator: `node scripts/content-validate.mjs --unsafe-local <item>` one item at a time (no Docker in this cloud
  container; `--unsafe-local` is the validator's own option for a disposable container), then
  `node scripts/content-validate.mjs content/launch/S5 --no-run` on the whole stage (68/68 PASS) and
  `node scripts/content-launch-dupes.mjs` (0 duplicates in 979 items) before every push
- Timing warnings only, under machine load (C/C++ references 250-490 ms on a 1000 ms limit in a few problems)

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
| 4 | backtracking-with-pruning | written, PASS | 16 / 16 | lesson PASS (20 code blocks, 2 hands-on, 7 quiz; 4,533 words against 2,400: s04, s06, s10 could be trimmed); 3 L1 + 10 L2 + 3 L3 PASS; parity 0 errors; viz OK | done |
| 5 | merge-sort-and-inversions | written, PASS | 11 / 11 | lesson PASS (18 code blocks); 11 problems PASS (3 L1, 7 L2, 1 L3); parity 0 errors; viz OK | done |
| 6 | quick-sort-and-quickselect | written, PASS | 9 / 9 | lesson PASS (18 code blocks); 9 problems PASS (3 L1, 6 L2); parity 0 errors; viz OK | done |
| 7 | dohraao-recursion-and-backtracking | written, PASS | 12 / 12 | lesson PASS (10 code blocks); 12 problems PASS (4 L1, 8 L2); parity 0 errors; viz OK | done |
| 8 | pointers-and-references | written, PASS | 12 / 12 | lesson PASS (12 code blocks, 8 quiz; about 3,500 words against 2,200) | 6 L0 + 6 L1 PASS; parity 0 errors; viz OK; done |
| 9 | linked-list-basics | written, PASS | 12 / 12 | lesson PASS (16 code blocks); 12 problems PASS (4 L0, 8 L1); parity 0 errors; viz OK | done |
| 11 | linked-list-reversal | written, PASS | 12 / 12 | lesson PASS (16 code blocks); 12 problems PASS (304 renamed `yard-master-orders` after a slug clash with 312) | done |
| 12 | doubly-and-circular-lists | written, PASS | 8 / 8 | lesson PASS (12 code blocks); 8 problems PASS | done |
| 13 | stack-applications | written, PASS | 16 / 16 | lesson PASS (position 0 of module 3); 16 problems PASS | done |
| 14 | queue-deque-applications | written, PASS | 10 / 10 | lesson PASS (12 code blocks; English 56% over the 2000-word target); 10 problems PASS | done |
| 15 | expression-evaluation | written, PASS | 8 / 8 | lesson PASS (14 code blocks); 8 problems PASS | done |
| 16 | monotonic-stack | written, PASS | 16 / 16 | lesson PASS (16 code blocks; ~4100 words vs 2400 target); 16 problems PASS | done |
| 17 | monotonic-deque | written, PASS | 13 / 13 | lesson PASS (14 code blocks); 13 problems PASS | done |
| 10 | linked-list-fast-slow | written, PASS | 12 / 12 | lesson PASS (14 code blocks; a hands-on test was shrunk under 900 KB after the first run failed on a 1.5 MB output); 12 problems PASS | done |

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

Chapter 4 (L2, after the resume):

- The 10 L2 drafts were restored from the autosave snapshot; 8 were complete and passed as they were; crossword-word-fit
  and longest-simple-path-grid were rewritten from scratch.
- additive-number-split: the C++ wrong solution that dies on an uncaught stoll exception is `FAIL` (the runner reports
  it as WA), as lane C2 decided.
- crossword-word-fit has no TLE anti test (every word order is fast at these limits); longest-simple-path-grid's TLE
  wrong solution relies on Python speed (about 3× over the limit here): check on the real runner.

Chapter 4 (L3):

- partition-k-equal-boxes: n ≤ 22 (not 24); search truck by truck with symmetry, equal-weight skip and a free-weight
  bound; "smallest assignment" ordered truck by truck (the first packing the search finds, proved and brute-checked).
- no-cheating-seat-plans (first named exam-hall-seating, which clashed with an S2 slug and title; renamed before it was
  committed): the answers in one test add up to at most 10^5, because the no-DP search visits every placement; c ≤ 10.
- cryptarithm-solver: t ≤ 3 puzzles per test (worst puzzles need about 1.4·10^6 calls in Python).

Chapter 5 (`merge-sort-and-inversions`):

- `closer-than-k-pairs` was renamed `gap-above-k-pairs` (the problem counts a[i] − a[j] > k; the old slug said the
  opposite).
- `double-trouble-pairs` was renamed `mithai-double-trouble-pairs` by the coordinator (1 Dec 2026, folder too; title
  still "Double trouble pairs" / "Double trouble jode"): the DSA starter pack, which the staging demo site took in,
  has a problem at that slug ("More than double", the same count), and the import refuses a slug a problem that was
  not uploaded has. The chapter's `related` lists point to the new slug. `node scripts/content-launch-dupes.mjs` now
  also checks every stage against every starter pack's addresses. Validator: S5 `--no-run` 87/87; full gates
  (`--unsafe-local`) on the renamed problem: PASS.
- mithai-double-trouble-pairs, range-sum-count and gap-above-k-pairs state n ≤ 10^5 or 2·10^5 with values up to 10^9 or
  2·10^9, which allows inputs over 900 KB; the actual tests stay under 900 KB (large n with small values). Lower n would
  make the C++ O(n^2) TLE unreliable.
- crossing-ropes-count: n ≤ 10^5 (so int counts overflow) and the sum of |x − y| ≤ 10^7 (Python reference about 0.9 s).
- merge-k-sorted-lists-small defines its move count by rounds; a top-down split gives a different count (27 vs 29 on
  the sample), shown in the editorial.

Chapter 6 (`quick-sort-and-quickselect`):

- sort-colours-three-way: a swap of a place with itself is skipped and not counted (otherwise the answer is just
  #R + #B and the algorithm is not needed).
- median-of-hostel-heights (sum n ≤ 10^5, heights in micrometres), top-k-closest-stalls (positions ±1.5·10^9 so the
  int distance overflows), anti-pivot-sort (n ≤ 10^5) and wiggle-arrange (total n ≤ 10^5): limits raised so the
  fixed-pivot wrong solutions TLE reliably; the big tests use small values to stay under 900 KB.
- wiggle-arrange has no custom checker: the statement fixes one answer (the "shop rule"), proved to be a wave whenever
  any wave exists (checked by brute force for n ≤ 8).
- kth-smallest-mark and median-of-hostel-heights overlap (the median is the k-th smallest); the editorials say so.
- Python references in three problems use a fixed-seed random generator (stable dry-run frames); the others seed
  from the clock.

Chapter 7 (`dohraao-recursion-and-backtracking`) problems:

- weights-on-the-tarazu: n ≤ 24 (three choices per weight; 3^12 sums per half).
- exam-days-timetable is NP-hard in general; the reference is fast on the generated tests (unique timetables, chains,
  repeated blocks) and the editorial says so; its approaches.optimal.time is a sentence, not a big-O.
- downhill-water-reach: the Java "no big-stack thread" mistake cannot be caught on our runner (-Xss64m), so the
  crash-on-deep-recursion wrong solution is in JavaScript.
- mithai-tray-totals and cash-box-never-short promise a bound on the search (checked by the validator), as earlier
  chapters do.
- `related` in this revision chapter points to earlier chapters' problems (AUTHORING says the same chapter): the
  owner decides which rule wins.

Chapter 8 (`pointers-and-references`):

- arrow-script-runner (11) and board-pointer-drill (2) both simulate pointer commands; 11 adds next-links and chain
  printing and has a different story. Check the pair is not too close.
- Dry runs of remove-fused-bulbs and arrow-script-runner focus an array cell by index; confirm the renderer accepts it.

Chapter 7 lesson: about 470 KB item.json because one hands-on test has 70000 numbers (so an int count overflows).

- The lesson's Java hands-on (`java-fast-power`) reads input with `Scanner` (one line, three numbers); problems use the
  `In` class.


- `linked-list-fast-slow` `token-machine-repeat` (212): the writer changed the digit-square idea to f(x) = (x·x + c) mod m so that a slow O(L²) scan really TLEs; one line mentions "a well-known method for splitting numbers into factors" without a source.
- `linked-list-fast-slow` 207-212: a visited-set solution passes the judge (the editorials say so); only O(n²)/O(L²) ideas without memory TLE.
- `linked-list-reversal` `yard-master-orders` (304) and `shunting-yard-flips` (312) no longer share a setting (312 moved to the Kazipet depot), but 312 is a strict generalisation of 304 (p = l−1 gives 304), both railway-yard stories. 304's budget is sum of r ≤ 2·10⁶ (walking to l costs l steps).
- `queue-deque-applications` lesson: interview qa 3 solves Josephus with a queue; library example needs Java 9+ (`List.of`).
- `linked-list-reversal` 307 renamed to a library returns-shelf story (too close to 302/305); 307 Hinglish gender agreement reworked by hand, worth a read. 310 gives no next[] (slip i follows i+1) to stay under 900 KB.
- `doubly-and-circular-lists` 404 `antakshari-chit-circle` is the lesson's Josephus idea with a new chit each round plus walk-the-shorter-way: check it is far enough from the lesson. 402 prints only the last stop per ride (t up to 10^9). 407 gives start order 1..n, not a next[] array (input size).
- `monotonic-stack` lesson: C++ hands-on prints the sum of waits and a count, not per-day waits (100 KB output limit).
- `stack-applications`: L1/L2 pairs on close ideas: `longest-balanced-start` (3) vs `toran-longest-balanced-run` (14), `laddoo-box-lightest` (4) vs `parcel-pile-undo-min` (12), `scorer-undo-redo` (7) vs `cyber-cafe-undo-redo` (16); each L2 adds a real twist, but check they don't read as repeats. `scorer-undo-redo` is also near the lesson's undo/redo example and S3 `undo-typing-stack` (undo only). `fest-call-chain-order` has no wrong solution for plain recursion (it would likely pass at depth 10^5 on our runner); the text teaches the explicit stack. Only one expression problem each at L0 (`postfix-tally-sheet`) and L2 (`munim-ledger-expression`), so chapter 15 keeps the topic.
- `queue-deque-applications`: 110 `washing-machine-turns` brute is a direct formula, not a simulation (sample 2 has 3·10^9 turns); 107/108 interview follow-ups mention later topics (gcd of newest k, reverse a part); 107 two-stack gcd queue is near the stack chapter's two-stack and min-count ideas (different aggregate).
- `expression-evaluation`: tag topic `expression-parsing` is new (validator accepts it); C signatures in 205/207 keep the operator table in globals (statements say so); 204's slow solution TLEs only on right-chain tests; each problem also ships a recursive brute.py that runs on small groups only.
- `monotonic-stack` 301-307: 305 `station-rush-swing-total` is close to the lesson's contribution technique (twist: both-side tie rule + modular subtraction); 303/304/307 are classic ideas (remove k digits, maximal rectangle, trapped water) with our own stories, tests and editorials.
- `monotonic-deque`: same-technique pairs with different questions: 406 `food-stall-best-length-band` vs 410 `mithai-buy-sell-within-k` (closest pair; 410 is the one to replace if too close), 405 vs 409 (two deques: shortest steep run vs count steady stretches), 404 vs 412 (deque DP). 407's answer rests on a proof; its brute is an independent DP. 413 uses single-digit levels only to keep input small.
- `monotonic-stack` 308-316: 309 `relay-team-best-strength` (max of min×sum) and 314 `grit-score-grand-total` (sum of min×sum mod p) are the same family; 315 `mast-stretch-bookends` touches 302's who-sees idea; 316 `short-combo-cheapest-sum` is the lesson's sum of subarray minimums plus a length limit (new part: closed-form pairs_within).
- Lessons: all 23 written and PASS (ladder-1200-1400 last; its `next` is S6's tree-basics-traversals and it lists S4's ladder-1000-1200 as a prerequisite). The greedy-with-sorting-and-heap lesson says learners met greedy basics in S4, but no `greedy-basics` lesson exists under content/launch yet (coordinator: S4 lane).
- Validator after the 1 Dec merge (new gates, `npm run build` rerun): stage passes; two Hinglish editorials sit just under their word targets as warnings (flattest-fest-stage-plot 4945/5000, mess-line-about-turn 3469/3500).
- `dohraao-lists-and-stacks`: 608 was rewritten (`blackboard-bracket-redraw`) because the first idea duplicated 606's stack + binary search; 611 `book-trolley-thickest` slow solution only TLEs on the seesaw anti test (~2.2 s vs 1 s); 612 is the lightest (list walk + next greater); 607's merge-neighbours-at-bigger-cost is a known exercise idea (originality note says so); 605's statement states the old-neighbours fact outright; related links mix chapters (as chapter 7).
- `amortized-and-recurrence-analysis`: 510 `piggy-bank-fair-fee` answers a reduced fraction (a whole fee could only be 1-3); its reference relies on a proof (last growth push has the largest average), brute agrees on 3000 cases. 509's early-carry wrong solution is caught by 2 tests only. 502/509 share the Dadar station story on purpose (a pair).
- `priority-queue-patterns`: 9 `pilgrim-bus-fewest-diesel-stops` is the same idea (fewest fuel stops, max-heap regret) as the ladder lesson's C++ hands-on: one of the two should change. 16 `repair-desk-urgent-first` (preemptive) vs 5 `lab-server-priority-runs` (non-preemptive) are close. 14 `haveli-roof-rainwater` is the 2D follow-up of `monsoon-pillar-water`. 15 `bank-flow-window-median` is near S3 `running-median-sets` (twist: fixed oldest-first removal with lazy heaps). Hospital triage was skipped as too close to S3 `task-priority-board`.
- `intervals` 101-108: 104 `cricket-nets-fewest-cancels` is a classic; 108 `mithai-oven-turned-away` is near the lesson's min-rooms and S3 `rooms-needed-heap` (new: k fixed ovens, count turned away, register-order ties).
- `intervals` 109-115: 112 `flood-reports-live-stretches` (add-only union) and 114 `highway-closure-register` (add/remove/query) are relatives; in 113-115 the TLE wrong solution is Python only (C++ brute vectorises); 112/114 Python/C/JS references use sorted-list shifting (O(n^2) moves, fast at these sizes, said in the editorials).
- `greedy-with-sorting-and-heap`: 204 `fair-stalls-pocket-money` is the same drop-the-worst regret idea as the lesson and chapter 20's hostel-certificates (editorial says so); 207 names Johnson's rule; 201/202 are single-key relatives of the lesson's t/w ordering; 212/214/215 optimality proofs rest on min-cost-flow reasoning (sketched, backed by brute checks); 215's TLE DP also runs out of memory on big k.
- `ladder-1200-1400` 1-12: 3 `one-lane-cart-clash` is close to the dohraao-lists-and-stacks lesson's "carts breaking on a rail" worked example; 8 `closest-diyas-on-the-ground` is the classic closest-pair; related links point to existing S5 problems in other chapters.
- `ladder-1200-1400` 13-23: 13 `wall-mural-nested-count` uses the same merge-sort dominance count as 9 `both-subjects-higher-pairs` (per-item with <= vs total with strict); 14 (ladders-and-bricks shape), 16 (top-k sum with removals) and 21 (remove ab/ba pairs) are well-known shapes with our own stories and twists; slow C++ wrong solutions run 1.2-5 s on a 1 s limit (tightest 19 at ~1.9 s).
- `ladder-1200-1400` 24-34: 29 `tailor-orders-least-fine` (sort by t/w) is the same rule as the greedy lesson's patients-by-t/w worked example; 32 `kabaddi-alliance-merge-cost` is close to 607 `dangal-bout-prize-total` (merge neighbours); 33 `run-rate-longest-stretch` builds on the widest-ramp idea of 310 `trek-widest-climb`; 34 is the classic skyline; 24's int-product wrong solution expects FAIL (signed overflow UB). A smallest-product merge greedy for 32 agreed with the DP on all random tests and is not claimed wrong.