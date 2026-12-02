# Lane C3: stage S3 log

## Status (update at every stop)

**S3 is finished (1 Dec 2026, 07:20 UTC).**

- Chapters done: 23 of 23 (math-for-complexity, time-complexity-big-o, constraints-to-algorithm,
  memory-stack-and-heap, classes-and-objects-for-dsa, generics-templates-and-boxing, containers-overview,
  sorting-with-comparators, hash-sets-and-maps, ordered-sets-and-maps, stack-queue-deque-pq-apis,
  library-algorithms-and-utilities, dohraao-containers, local-setup-and-debugger, fast-io-and-template,
  language-pitfalls, problem-solving-framework, interview-basics-and-mock-rubric,
  reading-cp-statements, simulation-and-implementation, cf-800-archetypes, first-virtual-contest, ladder-800).
- Problems done: 290 of 290 (validated).
- Validator (29 Nov – 1 Dec 2026): chapters 1, 2, 3 and 5 each 11/11 PASS, chapter 4 9/9, chapter 6 7/7, chapter 7 17/17,
  chapter 8 21/21, chapter 9 18/18, chapter 10 18/18, chapter 11 12/12, chapter 12 14/14, chapter 13 13/13, chapter 14 7/7,
  chapter 15 9/9, chapter 16 13/13, chapter 17 15/15, chapter 18 5/5, chapter 19 13/13, chapter 20 23/23, chapter 21 21/21,
  chapter 22 13/13, chapter 23 21/21 PASS (chapter 16 onward on the v1.1 validator with `--unsafe-local`). Dupes script:
  0 duplicates across S0–S5.
- PRs: chapters 1–15 in PR #102 and chapters 16–22 in PR #106 (both merged); chapter 23 in a new draft PR from this
  branch.
- For the owner to review first (details in each chapter's "For the reviewer"):
  - The coordinator notes below: the curriculum's `int(1e9) * 2` claim, the missing Java `In` helper, and the v1.1
    visual gate not running traces (dry-run captions are checked only by this lane's tools).
  - Lessons over their word target: cf-800-archetypes 32%, simulation-and-implementation 26%.
  - first-virtual-contest's contest-format, penalty and rating figures (stated roughly, with hedges).
  - ladder-800: 2 planned slugs were already taken and were renamed (entry-log-depth, clock-shift-minutes);
    heavy-input-sum trains output format, because slow I/O does not TLE inside the 1 MiB test limit (measured).
  - Some measured-not-proved bounds (state-cycle-shortcut, distinct-digit-year) and library-behaviour wrongs
    (earliest-finish-order's unstable sort), each stated in its editorial.

## For the coordinating session (things this lane may not edit)

- The v1.1 validator's visual (dry-run) gate does not run traces (a problem agent found it an empty function), so
  trace@1 captions and marker ids are still checked only by this lane's own tools and agents' tracers.

- `docs/content/curriculum/dsa-cp.json`, chapter `language-pitfalls`, `cpp_notes` says `int(1e9) * 2` overflows. It
  does not: 2000000000 fits in an `int` (2147483647 is the top). The S3 lesson says it "just fits" and uses
  `int(1e9) * 3` as the real overflow (GCC gives `-Woverflow`). The curriculum note should be corrected.

- The Java `In` helper box that S3 `fast-io-and-template` builds on ("Java FastReader line-by-line: `In` dabba
  khulta hai") does not exist anywhere in content/ yet; the curriculum docs only describe it (S1–S2 starters calling
  `nextInt()`, `next()`, `nextLine()` with `throws IOException`). The S3 lesson writes its own class with those
  methods on BufferedReader + StringTokenizer; its `nextLine()` returns the rest of the current line when tokens are
  left on it, else the next whole line. The S1–S2 starter should match this, or the S3 lesson needs a small edit.

- Done 1 Dec 2026: content format v1.1 added `course: "dsa"`, so every S3 lesson now uses it (they used `lang-cpp`
  before). All 189 committed S3 items pass the v1.1 validator's schema and rule checks (`--no-run`) after the change.
- The v1.1 validator runs bundle code only in a sandbox; this lane's container has no Docker, so the lane runs it with
  `--unsafe-local` (a disposable container, our own bundle).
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

- Runner (packages/runner, not lane-editable): a C++ program that dies on a signal (`std::bad_alloc` abort, deep
  recursion segfault) is reported as WA, not MLE/RE. Probable cause noted by a problem agent: the meter in
  `packages/runner/src/execute.ts` ends with WEXITSTATUS of a signalled status (0). Lanes therefore avoid C++
  wrong solutions that crash. Worth a fix and a re-run of the gates.
  Coordinator (1 Dec 2026): fixed by the runner-RE slice (a signal death is RE). The 2 C++ wrongs that crashed on
  every failing test, unsigned-rise-count and empty-safe-neighbours (`wrong-size-minus-one.cpp`, segfault, exit 139),
  now expect RE; their `why`, editorials and revision card say RE instead of "a crash is judged as WA here".
  Review (1 Dec 2026): 2 more C++ wrongs of local-setup-and-debugger crash on the samples and now expect RE too:
  robot-wall-bumps `wrong-no-edge-check.cpp` (SIGSEGV on all 3 samples; 27 RE, 3 WA, 8 pass) and reset-per-case-tally
  `wrong-sized-by-first.cpp` (SIGSEGV on sample 2; 10 RE, 3 WA, 23 pass). Their WA rested on undefined behaviour.
  robot-wall-bumps `wrong-swapped-bounds.cpp` keeps WA (16 WA, deterministic on the 1 x 2 room); its `why` names both.
- Trace spec: some dry runs watch `array.array` values or attributes (`nums.items`); F2 lists list/tuple/str/bytes.
  Check these when the trace harness lands (generics-templates-and-boxing: primitive-memory-sum, two-type-stacks).

- Deploy quota (29 Nov 2026): `deploy-web.yml` runs on every `pull_request` push, and this lane's many WIP pushes used
  up Vercel's free 100 deployments/day (`api-deployments-free-per-day`), so PR #102's `deploy` check failed and other
  branches' previews may fail until the quota resets. From chapter 8 on, agents draft in a scratch staging copy and the
  lane pushes once per finished chapter. A `paths-ignore: ["content/**"]` on the pull_request trigger would avoid
  this for content-only PRs (owner/infra decision).

- Renamed by the coordinator (30 Nov 2026, before the first staging import): S1 has `rectangle-area-perimeter` (one
  farm patch, `l w`), and the import fails a later stage's copy of a slug, so this lane's problem (rooms from corner
  points, `t` cases, 64-bit area) is now `rectangle-from-corners` (folder too), title still "Tiles for every room";
  `topper-of-the-class` points to it in `related` and both editorials. `node scripts/content-launch-dupes.mjs` checks
  every stage for a slug or title used twice. Validator: chapter 5 11/11 PASS with full gates (`--unsafe-local`); local
  import of S0 to S3 into one site: S3 189/189 passed and live.

- Renamed by the coordinator (1 Dec 2026, after the staging import refused it): the DSA starter pack, which the staging
  demo site took in, has a problem at `distinct-in-windows` ("Variety in every window", the sum over all windows), and
  the import refuses a slug a problem that was not uploaded has. This lane's problem (Farida's mithai boxes, each
  window's count printed) is now `mithai-box-flavours` (folder too), title still "Mithai box flavours" / "Mithai box
  ke flavours"; `duplicate-within-k`, `anagram-window-count` and `longest-distinct-streak` point to it in `related`
  and both editorials. `node scripts/content-launch-dupes.mjs` now also checks every stage against every starter
  pack's addresses. Validator: S3 `--no-run` 292/292; full gates (`--unsafe-local`) on the renamed problem: PASS.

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

### 3. constraints-to-algorithm: done (29 Nov 2026)

- Lesson: 12 sections, 2,503 English words, C++/Java code blocks with identical output, frames@1 dry run, quiz, hands-on.
- Problems 10/10 (L0 2, L1 8): operations-to-seconds, test-case-budget (L0); pair-sum-target-exists,
  closest-two-scores, max-pair-product, triple-sum-small, square-tiles-count, subset-target-small,
  count-inversions-small, many-small-tests (L1). Tests 31–45 each; every wrong solution caught with its verdict.
- Validator on the stripped copy: 11/11 PASS, no warnings. Own parity + viz check: 0 errors (4 warnings: constraints
  text identical in both languages, which is fine for formula lists).
- For the reviewer:
  - closest-two-scores: with |a_i| ≤ 10^9 the largest difference (2·10^9) fits in a 32-bit int, so an int-overflow
    wrong solution cannot fail. A too-small start value (`best = 1e9`) is used instead, and the editorial says why
    64-bit is still the safe habit. Raise the bound to about 1.5·10^9 if a real overflow trap is wanted.
  - subset-target-small: the "reachable-total table" wrong is marked `expect: FAIL`, not `MLE`, because the runner
    reports `std::bad_alloc` as WA.
  - square-tiles-count: the bare-`sqrt` claim was checked numerically (wrong on k²−1 for k from 2^26+1 to about
    9.5·10^7, and above 2^53 because n itself is rounded). Binary search is both the `better` approach and the brute.
  - count-inversions-small: only 2 wrong solutions (counting `>=`; j from 0). Starting j at i is not wrong with a
    strict `>`, and the editorial explains that. Merge-sort counting is pointed to S5.
  - Large tests are shaped to stay under the 1 MiB input limit (n 8·10^4–1.2·10^5 with full-range values; short
    values or 1-item tests for t = 10^5). TLE wrong solutions still time out clearly.
  - Four problems list a third approach (`better`) where a real second method exists (sort, binary search, hash set).
- Chapter 4 note (memory-stack-and-heap): the lesson uses 1 MB = 2^20 bytes everywhere, matching its problems; it
  also corrects the curriculum's `int a[10^6]` figure (it is 4 MB, about 3.8 MiB, not 8 MB).

### 4. memory-stack-and-heap: done (29 Nov 2026)

- Lesson: 1 MB = 2^20 bytes everywhere (rule, examples, hands-on, quiz), 2,242 English words (24.6% over the 1,800
  target), C++/Java code blocks with identical output, frames@1 dry run, hands-on with a hidden test that catches the
  "1 MB = 10^6" mistake. It corrects the curriculum's `int a[10^6]` figure: that is 4 MB (about 3.8 MiB), not 8 MB.
- Problems 8/8 (L0 4, L1 4): grid-memory-check, max-elements-in-limit, iterative-total, halving-call-tree (L0);
  deep-chain-walk, memory-plan-pick, flatten-grid-index, iterative-factorial-mod (L1). Tests 24–35 each.
- Validator on the stripped copy: 9/9 PASS, no warnings. Own parity + viz check: 0 errors (1 warning: memory-plan-pick
  constraints are formulas only, same in both languages).
- For the reviewer:
  - Constraints were lowered to keep input and output under 1 MiB: deep-chain-walk n ≤ 10^5, flatten-grid-index
    q ≤ 5·10^4, iterative-factorial-mod t ≤ 5·10^4, the four query problems t ≤ 10^4.
  - A deep C++ recursion (depth 10^6) segfaults locally but the validator's runner reports it as WA, not RE, so no
    C++ stack-overflow wrong solution is used. RE wrongs are Python recursion and one Java index error. The editorial
    says a deep C++ recursion "usually crashes, or the judge just sees no output". Worth checking when the real runner
    lands: a stack overflow should report RE.
  - `brute: false` on groups where the brute is too slow (halving-call-tree samples/edge/output_edge, deep-chain-walk
    anti/output_edge, iterative-factorial-mod output_edge).
  - flatten-grid-index's per-row overhead and deep-chain-walk's frame sizes are given as "about" (not measured).

### 5. classes-and-objects-for-dsa: done (29 Nov 2026)

- Lesson: 15 sections, 2,427 English words (21% over the 2,000 target), 5 programs in C++ and Java with identical
  output, frames@1 dry run (copy vs alias), 8 quiz MCQs, hands-on points-by-distance with a point that overflows int.
- Problems 10/10 (L0 4, L1 6): rectangle-from-corners (was rectangle-area-perimeter), topper-of-the-class, shared-ticket-counter, overdraft-guard
  (L0); closest-point-to-hub, edge-list-sort, fraction-ladder, clock-time-sort, node-chain-follow,
  duplicate-point-pairs (L1). Tests 25–35 each. Every C++/Java editorial defines its own small type.
- Validator on the stripped copy: 11/11 PASS. Own parity + viz check: 0 errors (8 warnings: formula-only constraints,
  and the lesson's section 5 heading, which is the curriculum's own Hinglish heading).
- For the reviewer:
  - Limits lowered for the 1 MiB rule: shared-ticket-counter q ≤ 10^5, overdraft-guard q ≤ 4·10^4,
    closest-point-to-hub n ≤ 4·10^4, node-chain-follow n ≤ 10^5. Max-n tests use small values.
  - edge-list-sort allows −2·10^9 ≤ w ≤ 2·10^9 (negative cost = a route that earns), so the Java subtracting
    `compareTo` really overflows and fails.
  - fraction-ladder: the double-division wrong is caught only by the "close" fractions (e.g. 999999999/1000000000 vs
    999999998/999999999 give the same double).
  - node-chain-follow: the recursive Python wrong fails on the default recursion limit; with `setrecursionlimit` it
    would pass on this machine, which the editorial says honestly. The off-by-one wrong has guards so it ends in WA.
  - closest-point-to-hub and duplicate-point-pairs rely on C++ int overflow wrapping (undefined behaviour) for the
    int wrong solutions; with this gcc they are caught as WA.
  - Dry-run captions are not machine-checked (no trace engine in the repo yet).
- Git note: the chapter 4 commit (`a693e05`) also swept in in-progress chapter 6 files; content is unaffected.

### 6. generics-templates-and-boxing: done (29 Nov 2026)

- Lesson: 14 sections, 2,496 English words (24.8% over the 2,000 target), 4 programs in C++ and Java with identical
  output, frames@1 dry run (`maxOf` on ints then strings), 7 quiz MCQs, hands-on score board with the learner's own
  generic Pair (a wrong `Integer !=` tie check fails its tests). The Java-only `Integer ==` demo is a non-runnable
  snippet, byte-equal in both languages.
- Problems 6/6 (L0 2, L1 4): bigger-of-two-any, same-number-check (L0); generic-pair-ranking, two-type-stacks,
  top-frequency-value, primitive-memory-sum (L1). Tests 29–43 each.
- Validator on the stripped copy: 7/7 PASS, no warnings. Own parity + viz check: 0 errors, 0 warnings.
- For the reviewer:
  - Boxing memory: the curriculum says "~4x"; the lesson says "roughly 4 to 5 times" with the bytes (4-byte
    reference + 16-byte Integer ≈ 20 bytes vs 4), matching the memory-stack-and-heap lesson.
  - generic-pair-ranking scores use the full 32-bit range (not ±10^9) so the subtracting comparator really overflows;
    on big tests Java's sort may throw instead of WA (stated in its `why`).
  - primitive-memory-sum: memory limit 64 MB, n ≤ 5·10^6 (not 10^7) so the Python reference fits; the Java
    `ArrayList<Integer>` wrong is a verified MLE (OutOfMemoryError). A C++ `vector<long long>` wrong was dropped
    because the runner reports bad_alloc as WA (see the coordinating-session note).
  - Limits lowered for 1 MiB: same-number-check and generic-pair-ranking n ≤ 4·10^4, two-type-stacks q ≤ 10^5,
    top-frequency-value n ≤ 10^5.
  - Prerequisite `dynamic-arrays` comes from the curriculum (another lane's chapter); not checked here.

### 7. containers-overview: done (29 Nov 2026)

- Lesson: 12 sections, 2,750 English words (exactly 25% over the 2,200 target), 5 programs in C++ and Java with
  identical output, frames@1 dry run (a self-written array that doubles, with an `array` layer), 8 quiz MCQs,
  hands-on "a line with 2 doors" (deque / ArrayDeque).
- Problems 16/16 (L0 6, L1 10): last-item-tracker, rotate-the-queue, best-pair-score, two-ended-line,
  drop-the-negatives, row-and-column-sums (L0); insert-at-positions, josephus-with-deque, merge-two-sorted-lists,
  sort-pairs-by-second, collapse-adjacent-repeats, last-k-readings, transpose-jagged-grid, erase-while-walking,
  three-key-ranking, choose-the-container (L1). Tests 29–38 each.
- Validator on the stripped copy: 17/17 PASS. Own parity + viz check: 0 errors (1 warning: formula-only constraints).
- Drafted in the scratch staging copy (see the deploy-quota note) and copied in once. Early partial copies of
  last-item-tracker, rotate-the-queue, insert-at-positions and last-k-readings went into WIP commits and were later
  deleted; this commit holds the final versions.
- For the reviewer:
  - rotate-the-queue is many rotations (m ≤ 10^4 runs, k_i ≤ 10^18) on a board of names, so it does not repeat
    time-complexity-big-o's canteen-queue-rotation.
  - Vector-front TLE wrongs (two-ended-line, choose-the-container) use `vector<long long>`: a `vector<int>` at the
    largest 1 MiB input took about 1.6 s against 1 s, too close to call. The erase-while-walking O(n²) wrong uses
    `list.remove` (search from the front) because `del a[i]` is too fast to time out.
  - josephus-with-deque: the Java `ArrayList.remove(0)` wrong is only about 2x over its limit (4.0 s vs 2 s).
  - Limits lowered for 1 MiB in most problems (e.g. last-k-readings n ≤ 10^5, transpose-jagged-grid ≤ 10^5 cells,
    insert-at-positions q ≤ 5·10^4, merge-two-sorted-lists n, m ≤ 4·10^4, three-key-ranking n ≤ 5·10^4).
  - choose-the-container: C++ uses deque indexing; Java and Python use a centred array of size 2q + 1 (Java's
    ArrayDeque has no index access; Python's deque indexing is O(n) in the middle).
  - Lesson: the Java `Arrays.sort` note says "on older Java versions" quicksort on int[] can be forced to O(n²);
    re-check that wording before the sorting chapter. Growth factors (ArrayList ≈ 1.5x, GCC vector 2x) are stated as
    library-dependent.
  - Dry-run captions with indexing (`{a[i]}`, `{runs[-1][1]}`) and stack/queue/array layers are not machine-checked
    yet.

### 8. sorting-with-comparators: done (29 Nov 2026)

- Lesson: 13 sections, 3,048 English words (24% over the 2,450 target), 6 programs in C++ and Java with identical
  output, frames@1 dry run (insertion sort with a comparator, ties keep input order), 8 quiz MCQs, hands-on
  "Longest words first".
- Problems 20/20 (L0 4, L1 14, L2 2): sort-heights-desc, sort-words-by-length, stable-roll-call, median-of-scores
  (L0); event-schedule-sort, sort-by-digit-sum, custom-alphabet-order, largest-concatenation, sort-by-absolute,
  kth-after-sort, sort-indices-by-value, closest-gap-pairs, sort-dates-text, min-max-pair-sum, interval-end-order,
  team-stable-groups, parity-then-value, word-frequency-rank (L1); weighted-job-order, exact-ratio-standings (L2,
  37 tests each, editorials 3,657–3,797 words). Tests 30–37 each.
- Validator on the stripped copy: 21/21 PASS. Own parity + viz check: 0 errors (6 warnings: formula-only
  constraints).
- For the reviewer:
  - Java `Arrays.sort(int[])`: the lesson says Java 8 and 11 can be pushed to O(n²) by anti-quicksort input and that
    the primitive sort has a heap-sort fallback "since JDK 14" (confirmed present in the local JDK 21; the JDK 14
    origin, change JDK-8226297, is from memory). Safe habits taught: shuffle, sort Integer[]/List, or encode to long[].
  - Overflow traps needed wider ranges than the briefs said: with values ≤ 10^9 a difference or sum (≤ 2·10^9)
    still fits in int. So sort-heights-desc |h| ≤ 2·10^9, event-schedule-sort times in ±2·10^9, sort-by-absolute the
    full int range (`Math.abs(Integer.MIN_VALUE)`), sort-indices-by-value / closest-gap-pairs / min-max-pair-sum
    values to 2·10^9, interval-end-order ±2·10^9.
  - stable-roll-call and team-stable-groups: the C++ `std::sort` wrong passes small inputs (libstdc++ uses insertion
    sort for ≤ 16 items) and fails from 17–25 items on; the editorials say so and the anti tests are large.
  - event-schedule-sort: "tie by end only" is not a wrong (equal starts → shorter ends earlier); the wrong is
    "length before start".
  - interval-end-order: for equal ends, "l descending" means the later start (shorter window) first; the statement
    says so plainly.
  - weighted-job-order: t, w ≤ 10^9 so that doubles really misorder a near-tie (sample 3: 242 vs 243); the true
    minimum reaches about 1.6·10^27, so the answer is printed mod 10^9+7. Brute is an exact subset DP (n ≤ 14).
  - exact-ratio-standings: near-ties are Farey neighbours; the `<=` comparator trap is explained in the editorial only
    (C++ UB is not a deterministic wrong).
  - Several Java subtracting-comparator wrongs give WA on small tests and may throw "Comparison method violates its
    general contract" on large ones; WA is caught either way.

### 9. hash-sets-and-maps: done (29 Nov 2026)

- Lesson: 13 sections, 2,606 English words (24% over the 2,100 target), 6 programs in C++ and Java with identical
  output (keys always sorted before printing), frames@1 dry run (a chaining set of 4 buckets, then a rehash to 8),
  8 quiz MCQs, hands-on add/del/has/count. Difficulty set to medium (the chapter has L2 problems and covers internals).
  Library defaults were read from the local toolchains: Java HashMap load factor 0.75, 16 buckets, treeify at 8/64;
  C++ max_load_factor 1.0 with GCC prime bucket counts.
- Problems 17/17 (L0 4, L1 9, L2 4): first-repeat-ticket, distinct-visitor-count, phonebook-lookup,
  vote-tally-winner (L0); pair-sum-count, anagram-groups-count, map-api-trace, isomorphic-codes, common-and-unique,
  mithai-box-flavours (was distinct-in-windows), first-unique-letter, duplicate-within-k, frequency-of-frequencies (L1);
  longest-distinct-streak, subarray-sum-count, two-pair-sum-exists, anagram-window-count (L2, 41–42 tests,
  editorials 3,668–3,829 words). No anti-hash tests (S4 `hashing-pitfalls`).
- Validator on the stripped copy: 18/18 PASS. Own parity + viz check: 0 errors (5 warnings: formula-only
  constraints).
- For the reviewer:
  - two-pair-sum-exists uses a custom checker (`checker.py`, any valid answer), the first in S3; check that the
    importer handles `checker.kind: "custom"`. n ≤ 1000 (not 2000: the Python pair map used ~224 MB of 256 MB);
    time limits doubled (C/C++ 2 s, Java 4 s, Python/JS 6 s). Its dry run ends in YES, so the `none` step never fires.
  - Hash-iteration-order wrongs (vote-tally-winner, common-and-unique, frequency-of-frequencies) really fail on the
    runner; frequency-of-frequencies only differs when counts exceed the bucket count, so its anti tests do that.
  - map-api-trace values are 1–10^9 so the C++ `m[k]` read bug shows only in a later `size`/`del`, as the editorial
    teaches. The `m[key]` read trap is explained in the lesson prose and quiz, not a code block (the two languages
    behave differently).
  - Dry runs use the F2 `map` layer (with `sort: "key"`) and array layers for sets, new in this bundle; check the
    player draws them. The trace harness has not been run.
  - Limits lowered for 1 MiB in most problems (e.g. phonebook-lookup n, q ≤ 2·10^4; anagram-groups-count n ≤ 6·10^4).
  - Several C/C++ references drew "over 25% of the time limit" warnings during busy runs (250–440 ms vs 20–50 ms
    locally); the final runs were clean apart from those noted.

### 10. ordered-sets-and-maps: done (29–30 Nov 2026)

- Lesson: 15 sections, 2,856 English words (24% over the 2,300 target), 6 programs in C++ and Java with identical
  output, frames@1 dry run (a price set through insert, erase, ceil and floor, 11 frames), 8 quiz MCQs, hands-on
  multiset add/del/ceil/floor (7 tests). Some figures come from the local toolchains, not a standard: about 40 bytes
  per `set<int>` node (GCC 13), Java submap view `size()` is O(k) (OpenJDK 21). Some English headings are the
  writer's own rendering of the curriculum's Hinglish headings.
- Problems 17/17 (L0 4, L1 9, L2 4): sorted-unique-roster, floor-price-lookup, next-free-seat, top-and-bottom-board
  (L0); ticket-multiset-ops, closest-value-queries, booking-conflict-check, window-max-multiset, timeline-map-events,
  greedy-price-match, price-update-board, count-in-range-map, rank-on-insert (L1); running-median-sets,
  best-ticket-for-each, merge-bookings-online, k-nearest-after-updates (L2, 40–43 tests, editorials 3,939–4,265
  words).
- Validator on the stripped copy: 18/18 PASS. Own parity + viz check: 0 errors (6 warnings: formula-only
  constraints).
- For the reviewer:
  - Python, JS and C have no ordered set/map, so their references use other tools (sorted arrays + binary search,
    `bisect`, lazy-deletion heaps, offline compression + Fenwick, a jump array, a monotonic deque). Editorials say
    so; C++ and Java always use the ordered container. Where the dry run follows Python (next-free-seat,
    price-update-board) it shows that structure, not a set.
  - rank-on-insert's C++ reference uses GCC's `__gnu_pbds` tree (`order_of_key`); it compiles in the runner, and
    the editorial says it is a GCC extension. Java has no order statistics, so Java uses compression + Fenwick and
    `headSet(x).size()` is the TLE wrong.
  - ticket-multiset-ops: `sell` prints YES as well as NO. Its C++ reference uses `map<int,int>`, because
    `multiset::count` is O(log n + copies); that is the TLE wrong and is taught as a trap.
  - Brief changes made by the writers: timeline-map-events is a water-tank log (a 64-bit level is believable in
    litres, not people); count-in-range-map allows at most 1000 distinct values (2000 put the Java reference near
    its limit) and has the 2-argument `subMap` trap in place of an overflow wrong (totals cannot overflow);
    best-ticket-for-each fixes the serving order in the statement (larger family first) so a sweep works;
    k-nearest-after-updates caps the sum of k at 7·10^4 (output would pass 1 MiB otherwise).
  - Some TLE wrongs are in Python because a C++ scan was too fast to fail clearly under the 1 MiB input cap
    (booking-conflict-check, merge-bookings-online, top-and-bottom-board, floor-price-lookup).
  - Two editorials quote timings measured on this machine: next-free-seat ("about 3.5 seconds" for the C++ walk) and
    sorted-unique-roster (the order GCC's `unordered_set` printed in example 1).
  - Some Java readers use `StreamTokenizer(new BufferedReader(...))` instead of the deprecated
    `StreamTokenizer(InputStream)` form used earlier.
  - Some crash-prone wrongs (running-median-sets) also segfault on a few tests; each also gives a plain WA on
    others, so the verdicts do not rely on the runner's signal quirk.
  - "Over 25% of the time limit" warnings appeared on busy runs for some C/C++ references (250–470 ms vs 10–60 ms
    locally).

### 11. stack-queue-deque-pq-apis: done (30 Nov 2026)

- Lesson: 14 sections, 2,484 English words (24% over the 2,000 target), 5 programs in C++ and Java with identical
  output, frames@1 dry run (a hand-written min-heap through 9 operations, 10 frames; it shows the heap array is not
  sorted), 8 quiz MCQs, hands-on min priority queue push/pop/peek (7 tests). The `b - a` comparator overflow is
  shown with 2000000000 and -2000000000. Section 4 (Java ArrayDeque) has no code block of its own; its Java side is
  in worked example 1. C++ reset advice is `pq = priority_queue<int>();`, not `pq = {}`.
- Problems 11/11 (L0 4, L1 7): undo-typing-stack, ticket-counter-queue, two-end-deck, smallest-token-heap (L0);
  bracket-depth-check, recent-calls-deque, kth-largest-stream, task-priority-board, rotate-queue-k,
  merge-sorted-streams, last-stone-heap (L1, 36–38 tests).
- Validator on the stripped copy: 12/12 PASS. Own parity + viz check: 0 errors, 0 warnings.
- For the reviewer:
  - Overlap with containers-overview: two-end-deck is close to `two-ended-line` (it starts from a given deck and
    prints the final deck), undo-typing-stack to `last-item-tracker` (it prints the whole text), rotate-queue-k to
    `rotate-the-queue` (the roster grows and shrinks between rotations and can be empty).
  - Brief changes made by the writers: last-stone-heap weights go up to 10^12 and its Java trap is `(int)(b - a)`
    (with positive weights ≤ 2·10^9, `b - a` cannot overflow); rotate-queue-k caps the roster at 1000 (each rotate is
    O(size)); recent-calls-deque uses `front + w <= t` in int as its overflow wrong (`t - W + 1` cannot overflow);
    task-priority-board has no TLE wrong (q ≤ 2·10^4; the editorial says the brute force would likely pass in C++).
  - merge-sorted-streams says plainly that sorting everything is also fast enough here, and teaches the heap for
    streams. Its editorial says `new PriorityQueue<int[]>()` throws ClassCastException on the first add (checked on
    Java 21, and the text names the version).
  - Dry runs use the F2 `stack`, `queue` and `tree` (`from: "heap"`) layers, new in this bundle; check the player
    draws them. last-stone-heap's Python dry run shows negated weights (labelled).
  - two-end-deck's slow wrong (`vector::insert(begin())`) is only about 2× its 1 s limit locally, the thinnest TLE
    margin in the chapter; two-end-deck's largest test is 1,000,014 bytes.
  - Under a loaded machine (load average ~20–29) some C/C++ references ran at 25–50% of their limit, and once the
    kth-largest-stream C reference timed out in a combined agent run; the final whole-chapter run passed.

### 12. library-algorithms-and-utilities: done (30 Nov 2026)

- Lesson: 15 sections, 2,632 English words (about 25% over the 2,100 target, at the top of the aim), 7 programs in
  C++ and Java with identical output, frames@1 dry run (next_permutation on 1 2 3: pivot, swap, reversed suffix,
  7 frames), 7 quiz MCQs, 4 interview Q&A, hands-on "count of x and first position ≥ x" (7 tests; the largest is
  n = q = 20,000 to keep item.json near 630 KB). Java gets a 10-line hand-written next permutation.
- Problems 13/13 (L0 3, L1 8, L2 2): sorted-count-lookup, festival-total-sum, all-seating-orders (L0);
  range-count-sorted, next-arrangement, first-extreme-positions, insertion-point-queries, dedupe-sorted-list,
  target-day-prefix, rotate-the-shelf, frequency-by-search (L1); permutation-filter-count, two-list-budget-pairs
  (L2, 48 and 43 tests, editorials 3,944 and 3,757 words).
- Validator on the stripped copy: 14/14 PASS. Own parity + viz check: 0 errors (6 warnings: formula-only
  constraints).
- For the reviewer:
  - `accumulate(..., 0)` overflow is undefined behaviour in C++, so no lesson program runs it; the prose says GCC
    "usually" shows -1294967296. festival-total-sum's C++ wrong does rely on GCC's wrap (it prints 1205032704).
  - The lesson's streams section quotes rough Java timings measured on this machine (OpenJDK 21, labelled as such).
    Its "C++ and Java" note says crafted tests can push `Arrays.sort(int[])` to O(n²) on Java 8 and 11; that is from
    the writer's knowledge, not tested here.
  - Brief changes made by the writers: permutation-filter-count asks for neighbours that differ by AT LEAST d (with
    "at most d" the sorted row is always the smallest good one; the editorial covers that as a follow-up);
    two-list-budget-pairs raises the time limits (C/C++ 2 s, Java 4 s, Python/JS 6 s) and its references also sort
    list A for speed (the dry run shows A sorted); first-extreme-positions has no TLE wrong (O(n·q) = 4·10^6 is
    intended; sparse tables come later); dedupe-sorted-list's slow wrong is Java `list.indexOf` (C++ `find` was
    too close to its limit); several problems gained an extra wrong (Java `Arrays.binarySearch` on repeated values).
  - Java references write their own lower/upper bound where needed and the editorials say why `Arrays.binarySearch`
    is not enough. all-seating-orders' Python reference uses `itertools.permutations`; names are 1–2 capital
    letters so 8! orders stay under 1 MiB (967,686 bytes).
  - next-arrangement's dry run is thin: C++ must call `next_permutation`, so the pivot steps are in the text only.
  - The editorials describe sibling problems in one line each; the lane checked them and fixed one
    (two-list-budget-pairs on sorted-count-lookup).
  - Busy-machine timing warnings (C/C++ references at 25–60% of their limits, 10–60 ms locally) appeared in agent
    runs and again in the final whole-chapter run (15 warnings, load average ~19); every item still passed.

### 13. dohraao-containers: done (30 Nov 2026)

- Lesson (revision chapter): 10 sections, 1,611 English words (24% over the 1,300 target), 5 programs in C++ and
  Java with identical output (one shows the safe form of 8 traps), frames@1 dry run (8 commands tried against an
  unsorted vector, a hash set and an ordered set, counting the values each looks at; 10 frames), 6 quiz MCQs,
  3 interview Q&A, hands-on "bag of numbers" (multiset add/remove one/has/smallest, 6 tests).
- Problems 12/12 (all L1, 34–41 tests): parcel-counter-mix, token-lookup-trap, boxed-id-match, unsigned-rise-count,
  remove-index-or-value, nearest-free-desk, min-first-dispatch, ledger-window-sum, merged-distinct-list,
  plate-stack-max, top-k-frequent, rooms-needed-heap. No statement names the container; each editorial opens its
  solution with a "Which tool and why" comparison.
- Validator on the stripped copy: 13/13 PASS (18 busy-machine timing warnings, load average ~20; references run in
  10–200 ms locally). Own parity + viz check: 0 errors, 0 warnings.
- For the reviewer:
  - The lesson's ordered-set counts in the dry run are a model (tree levels, about log2 n + 1), not measured
    comparisons; the prose says "about". The checkpoint's sub-rules (3 minutes to read, about 4 minutes a problem,
    a 7-minute cap, the last 3 minutes kept) are the writer's own; the curriculum fixes only 30 minutes and 4 of 6.
    The curriculum has no dry-run or hands-on heading here, so they sit in "Mixed worked examples" and "Practice set
    ka tareeka".
  - Three briefs repeated earlier problems, so the writers added a twist: parcel-counter-mix has a `turn` command
    (deque + direction flag; plain version = `two-end-deck`), ledger-window-sum is pay/undo/total on a screen of the
    last k entries (plain version = `last-k-readings`), top-k-frequent is a stream with `?` questions (static
    version = `word-frequency-rank`; this puts it nearer CF 1200–1300 than the chapter's 800–1100).
  - Two problems reuse earlier traps with a new task, as a revision chapter should: token-lookup-trap (`m[k]`
    inserting, `get` unboxing null; as in `map-api-trace`), boxed-id-match (`Integer ==`; as in `same-number-check`).
  - Thin TLE margins: parcel-counter-mix's `vector::erase(begin())` and boxed-id-match's nested loops run about
    1.6–1.7× the 1 s C++ limit locally (the 1 MiB cap stops bigger tests). They were caught on every run, but a
    faster judge could let them pass.
  - nearest-free-desk's input starts with a desk sheet (`.`/`#`) so the linear-scan wrong is a clear TLE under
    1 MiB. unsigned-rise-count's `size() - 1` wrong dies on SIGSEGV (reported as WA by the runner quirk); almost
    every test has an empty sheet, so it is reliable. remove-index-or-value's Java `remove(v)` wrong gives RE on
    most tests and WA on some.
  - Python, C and JS references use other structures where those languages lack one (Fenwick tree, hand-written
    heap, lazy-deletion heaps, a list with a head index); each editorial says so.
  - The lane checked the one-line sibling descriptions in every editorial and fixed two (min-first-dispatch on
    top-k-frequent, unsigned-rise-count on ledger-window-sum), in both languages.

### 14. local-setup-and-debugger: done (30 Nov 2026)

- First chapter of the module "Fast I/O and language traps" (positions 0–6).
- Lesson: 13 sections, 2,497 English words (about 25% over the 2,000 target; inline code is counted), 5 programs in
  C++ and Java with identical output, 3 worked examples with real, trimmed GCC 13.3 / OpenJDK 21 diagnostics (an
  unset `sum` and `-Wuninitialized`; `h[i + 1]` past the end caught by `-D_GLIBCXX_DEBUG` and AddressSanitizer while
  plain -O2 printed the right answer by luck; `n*(n-1)/2` int overflow caught by UBSan, and by `java -ea` in Java),
  a real gdb transcript, frames@1 dry run (a debugger session on `maxOf` with `best = 0`; watch, array, call stack and
  output layers, 8 frames), 6 quiz MCQs, 4 interview Q&A, hands-on "fix the `pre[r] - pre[l]` off-by-one" (5 tests).
- Problems 6/6 (L1 4, L2 2): shelf-position-lookup, reset-per-case-tally, robot-wall-bumps, checked-schedule-gaps
  (L1); overflowing-area-total, first-broken-entry (L2, 43 and 45 tests). Every editorial has a "How the tools catch
  it" section with real, trimmed output (ASan, UBSan, `-D_GLIBCXX_DEBUG`, `-Wall`, `-Wconversion`, gdb break/watch,
  `java -ea`).
- Validator on the stripped copy: 7/7 PASS (12 busy-machine timing warnings, load average ~18). Own parity + viz
  check: 0 errors, 0 warnings.
- For the reviewer:
  - The lesson states as fact that Java code must be `class Main` with no `package` line (checked in
    `packages/runner/src/languages.ts`: g++ -O2 -std=c++17, Java saved as Main.java and run without `-ea`). It tells
    learners to paste code into "the problem page's editor"; it does not name Studio, as nothing in docs/ ties Code
    Studio to submission.
  - Written from knowledge, not tested here: MSYS2's g++ usually has no AddressSanitizer; PowerShell rejects `<`;
    IntelliJ keys and its "Redirect input from" option; VS Code's Java debugger has no stdin box; the `g++-15` and
    `winget` Temurin names. Official sites are named as plain text (brew.sh, msys2.org, adoptium.net), not links.
  - shelf-position-lookup's off-by-one wrong reads `pre[n]` past a vector of size n; the garbage differs between
    machines, but every generated test has a range ending at n and prices are ≥ 1, so it fails reliably. Large tests
    reach totals of 9·10^13, not the full 2·10^14 the statement allows (1 MiB cap).
  - robot-wall-bumps' missing-edge-check wrong and reset-per-case-tally's "sized by the first case" wrong crash,
    which the runner reports as WA. checked-schedule-gaps' C++ reference keeps an `assert` (the judge passes no
    `-DNDEBUG`); its Java `assert` is off on the judge, and the editorial says so.
  - overflowing-area-total adds "the sum of all areas ≤ 4·10^18" so totals fit in 64 bits. Its C reference ran up to
    about 710 ms of 1000 ms on the loaded runner (≤ 0.05 s locally); limits were kept at 1000 ms.
  - first-broken-entry's C++ wrongs are all silent under the sanitizers; the editorial makes that the point (logic
    bugs need gdb conditional breakpoints).
  - reset-per-case-tally is close in spirit to `vote-tally-winner` (many cases, count printed too).
  - The lane checked the sibling descriptions in the editorials and fixed one (reset-per-case-tally on
    first-broken-entry), in both languages.

### 15. fast-io-and-template: done (30 Nov 2026)

- Lesson: 13 sections, 2,402 English words (23% over the 1,950 target), 8 programs in C++ and Java with identical
  output, frames@1 dry run (what sits in the output buffer and when it is flushed, 8 frames), 6 quiz MCQs, 4 interview
  Q&A, hands-on "sum n numbers spread over messy lines and count the lines that hold one" (7 tests).
- Problems 8/8 (L1 6, L2 2): flush-before-exit, names-after-count, scattered-number-tokens, quiet-debug-answer,
  mixed-reader-order, big-table-output (L1); command-lines-reader, many-cases-template (L2, 41 and 40 tests).
- Validator on the stripped copy: 9/9 PASS (11 busy-machine timing warnings, load average ~18). Own parity + viz
  check: 0 errors, 0 warnings.
- For the reviewer:
  - No problem's wrong relies on slow I/O: under the 1 MiB test cap the slow paths were measured on the runner and
    none comes near a reliable TLE (C++ `endl` per row on 60000 rows about 80 ms; Java `System.out.print` per value
    340–450 ms against 90–150 ms). The wrongs are I/O traps that give a clean WA or RE: an unflushed Java
    `PrintWriter` (0 bytes on small outputs; 876544 of 886824 bytes on a 60000-query test), `getline`/`nextLine()`
    right after reading the count, `parseInt(readLine())` on scattered numbers, debug on stdout, `scanf` mixed with
    `cin` after unsync (reliably loses data on the runner), `printf` mixed with `cout` (lines out of order).
  - The lesson quotes no timings (load ~20 made them meaningless); it gives `write` system-call counts measured with
    strace, labelled "on our machine (Linux, GCC 13, OpenJDK 21)": `endl` 100000, `'\n'` 144, after the 2 fast lines
    72, Java `println` 100000, `PrintWriter` 72. Its "the judge compares only stdout" rests on the validator.
  - quiet-debug-answer's references print about 600 KB of debug to stderr and pass; the runner counts stdout and
    stderr together against the 1 MiB output cap (2.4 MB of debug gets an output-limit verdict), and the editorial
    says so. They use buffered `clog` / a buffered `PrintWriter` on `System.err`.
  - big-table-output relies on the exact checker ignoring trailing spaces and trailing blank lines (confirmed on the
    runner) and says so.
  - command-lines-reader allows m ≤ 10^5 (10^6 input characters cannot hold more lines). One editorial claim was
    reasoned, not run: `cin >> m` then `getline` happens to work there, because the empty rest of line 1 is skipped
    like a blank line. Its `# viz: add` marker sits on a line added to carry it (`total = ...`, `(void)total` in C++).
  - names-after-count's dry run uses a `map` layer whose values are lists; check the player draws it.
  - The lane checked the sibling descriptions in the editorials and fixed three (they called big-table-output a
    "fast printing" problem and many-cases-template a large-output one), in both languages.

### 16. language-pitfalls: done (1 Dec 2026)

- Lesson: 15 sections, 2,748 English words (about 25% over the 2,200 target), 10 programs in C++ and Java with
  identical output (the C++ also clean under ASan, UBSan and `_GLIBCXX_DEBUG`), 4 worked examples (total area overflow,
  weekday negative mod, dropping failing scores while iterating, integer square root vs double precision), frames@1
  dry run (`it = v.erase(it)` removing scores below 40 from `35 72 18 90 40`, 7 frames), 8 quiz MCQs, 4 interview Q&A,
  a printable 15-row trap checklist, hands-on "big residues" (8 tests). Undefined-behaviour results appear only as
  labelled text, never as lesson code. Java fixes use `Math.floorMod`.
- Problems 12/12 (L1 8, L2 4): product-limit-check, empty-safe-neighbours, clock-wrap-modulo, boxed-score-equals,
  purge-while-scanning, epsilon-price-match, lookup-without-insert, abs-of-minimum (L1); cents-not-floats,
  circular-shift-queries, safe-midpoint-search, cascade-cleanup-stream (L2, 37–49 tests).
- Validator (v1.1, `--unsafe-local`): 13/13 PASS (3 timing warnings). Own parity + viz check: 0 errors, 0 warnings.
  `content-launch-dupes`: 968 items, 0 duplicates.
- For the reviewer:
  - The curriculum's `int(1e9) * 2` overflow example is wrong (2000000000 fits); the lesson says so and uses `* 3`
    (noted for the coordinating session above).
  - safe-midpoint-search allows e ∈ {1, 2, 3} and N up to 2^63 − 1 (the brief said e ∈ {2, 3}): with e ∈ {2, 3} a
    simulation showed the `(lo + hi) / 2` overflow never gives a wrong answer; with e = 1 and N > 2^62,
    `lo + hi + 1` wraps and the loop never ends (the TLE wrong).
  - cascade-cleanup-stream's recursion wrong is in Python (RecursionError): Java runs with `-Xss64m` on the runner and
    C++ recursion on a 10^5 chain survived the 8 MB stack. The references use their own stack.
  - Some wrongs read outside an array (circular-shift-queries' C++ negative mod) or crash (empty-safe-neighbours'
    `size() - 1`); the runner reports them as WA, and editorials quote only what was printed "on our machine".
  - lookup-without-insert's statement rules out 0 points, so the C++ "0 means unknown" idiom answers every lookup
    right and only corrupts the final size/top-k line.
  - clock-wrap-modulo's `unsigned long long` wrong is only wrong when m does not divide 2^64; tests avoid powers of 2
    except one deliberate edge test.
  - cents-not-floats says an epsilon version gets 22,442 of 50,000 answers wrong on random_large test 201 (measured;
    that version is not shipped). The v1.1 validator counts editorial words differently from before (it warned
    circular-shift-queries at 3,479 < 3,500; about 300 words were added in both languages).
  - Two English editorials (in purge-while-scanning's agent batch) have a loose list (a blank line before a late
    bullet); number parity with the Hinglish is exact.
  - The lane checked the sibling descriptions and fixed three (cents-not-floats on epsilon-price-match,
    purge-while-scanning on cascade-cleanup-stream, empty-safe-neighbours on safe-midpoint-search), in both languages.

### 17. problem-solving-framework: done (1 Dec 2026)

- First chapter of the module "Think, read and your first contest" (positions 0–14).
- Lesson: 14 sections, 2,734 English words (24% over the 2,200 target), 6 programs in C++ and Java with identical
  output, 4 original worked problems each taken from a brute force to a better method (even-sum pairs through all 4
  steps; multiples of 3 or 5 up to 10^18; range sums with prefix sums; buy once, sell once), a full fixed-seed stress
  test (1000 cases), frames@1 dry run (the stress loop catching a planted `x % 2 == 1` bug on a negative value,
  7 frames), 7 quiz MCQs, 4 interview Q&A, hands-on "pairs with a sum divisible by 3" (8 tests). George Pólya is named;
  the Hinglish title keeps the curriculum's spelling "Polya".
- Problems 14/14 (L0 4, L1 10): handshake-count, smallest-missing-roll, alternate-sign-total, longest-flat-stretch
  (L0); equalise-by-increments, fair-split-point, chocolate-break-count, best-trade-days, fewest-notes-change,
  triangle-from-sticks, digit-root-steps, mirror-string-fix, second-best-score, window-of-k-sum (L1). Every editorial
  walks Pólya's 4 steps by name, from a brute force through a stated observation, and shows a small stress test.
- Validator (v1.1, `--unsafe-local`): 15/15 PASS, no warnings. Own parity + viz check: 0 errors, 0 warnings.
  `content-launch-dupes`: 0 duplicates.
- For the reviewer:
  - `best-trade-days` was planned as `best-single-trade`, which S1 (`for-loop`) already uses; the S3 version adds a
    tie rule (earliest buy, then earliest sell; no profit prints `0 0 0`). The lesson's 4th worked example (buy once,
    sell once) covers the same idea at a simpler level.
  - chocolate-break-count's twist: each box arrives already broken into k pieces; the fewest and the most breaks are
    both S − k, and the brute computes the two separately so it does not assume they are equal.
  - fewest-notes-change uses exactly 2000, 500, 200, 100, 50, 20, 10, 5, 2, 1; the editorial proves greedy with an
    exchange table, checked by a DP for every amount up to 30000; it shows {1, 3, 4} where greedy fails.
  - Some groups set `"brute": false` (samples or output_edge with values near 10^9–10^18 the O(n) brute cannot
    handle); the brute still checks minimal, edge and random_small.
  - digit-root-steps' C reference ran at 22–23% of its 1000 ms limit in agent runs (25% warns), even with `fread`.
  - The lane fixed one sibling description (digit-root-steps on mirror-string-fix), in both languages.

### 18. interview-basics-and-mock-rubric: done (1 Dec 2026)

- Lesson: 13 sections (no dry run, as the curriculum says), 2,247 English words (24.8% over the 1,800 target),
  2 worked examples written as mock-interview transcripts (clarify questions, think-aloud, then C++ and Java code;
  second largest distinct value with NONE, first free ticket id with the n + 1 bound), 6 quiz MCQs, 3 interview Q&A,
  20 English think-aloud sentences with their Hinglish meaning, hands-on "the largest jump" (8 tests; jumps reach 4·10^9).
- Problems 4/4 (L1): pair-with-difference, merge-and-distinct-marks, first-unique-order-id, rotate-matrix-quarter
  (38–40 tests). Each editorial opens with "Questions to ask first" (the clarify checklist answered from the
  statement), then the think-aloud path from brute force, then "How to test it" with an OA partial-score paragraph.
- Validator (v1.1, `--unsafe-local`): 5/5 PASS, no warnings. Own parity check: 0 errors, 0 warnings. Dupes: 0.
- For the reviewer:
  - The learner AI mock page is only planned (tracker row AE5 not built; DSA-CP.md §16 #5 says to use the self-review
    form until it exists; `AiInterview.tsx` is the Hire-side candidate page). The lesson says Parikshaa "plans" an AI
    mock page and that details depend on the platform page; the self-review form is something learners fill in
    themselves. The rubric cell wording is the writer's reading of DSA-CP.md §8, and "mock #1 in S4 needs an average
    of at least 2.5" comes from the S4 checkpoint text. The OA format is given with "often" and "formats vary".
  - The lesson's two worked examples reuse the ideas of chapter 17's second-best-score and smallest-missing-roll, as
    interview practice.
  - `merge-and-distinct-marks` was planned as `merge-two-sorted-lists`, which containers-overview already uses; its
    brute force (join and sort) is fast enough, so it has no TLE wrong (3 wrongs). first-unique-order-id's ids are
    digit strings with leading zeros (a wrong parses them as numbers); its C/C++ references ran at 20–21% of the
    limit in agent runs (25% warns).

### 19. reading-cp-statements: done (1 Dec 2026)

- Lesson: 13 sections (no dry run, as the curriculum says), 2,439 English words (25.1% over the 1,950 target, just past
  the 25% aim; the validator accepts it), 8 code blocks (a reset demo and 3 worked examples: items sold by exactly 2
  stalls with `t` tests and sum of n; a permutation with p_i ≠ i or -1, "print any"; non-decreasing subarrays of length
  at least 2 with a 64-bit answer), 9 quiz MCQs, 4 interview Q&A, a 60-word statement glossary (6 tables of 10),
  hands-on "the first repeat" (the starter is the solution minus the reset line; hidden tests put many small tests
  after one big one). Its item.json is about 1.2 MB because the hidden tests are stored once per language.
- Problems 12/12 (L1, 38–43 tests): is-it-a-permutation, subarray-or-subsequence, pairwise-distinct-blocks,
  at-most-k-flips, big-product-modulo, smallest-after-one-swap, any-valid-pair, impossible-gives-minus-one,
  many-tests-light-reset, yes-in-any-case, inclusive-range-count, non-decreasing-fix. Each editorial opens with
  "Reading the statement": the words and limits that decide the solution and the misreading behind each wrong.
- Validator (v1.1, `--unsafe-local`): 13/13 PASS (1 timing warning). Own parity check: 0 errors, 14 warnings (all
  "translation identical" on the English-statement problems, below). Dupes: 0.
- For the reviewer:
  - English-statement practice (curriculum objective "4 sawaal English statement me"): is-it-a-permutation,
    subarray-or-subsequence, big-product-modulo and non-decreasing-fix keep their statement (input, output,
    constraints) in English in the Hinglish file too, with one italic Hinglish line on top saying so; titles, hints,
    sample explanations and editorials are fully Hinglish. Check the player and importer are fine with this.
    Coordinator (1 Dec 2026, language gates P03): the gate fails such a copy as "not translated" (L8), so each of the
    four now names its English fields in `translations["hi-Latn"].keep_base` (statement, input_format,
    output_format, constraints; non-decreasing-fix also statement_rules.no_answer and output_when_empty), which L8
    accepts for exactly those fields; Learn shows the English text there (CONTENT-FORMAT §2h). The validator prints
    them as a note.
    Owner's decision (1 Dec 2026, later): every chapter in simple English and Hinglish. So the four no longer use
    `keep_base`: their Hinglish statement, formats, constraints and statement rules are translated, and the
    statement's task line stays in English as a quoted example (a `>` quote after "Task wali line contest me English
    me aise likhi hoti hai:", then a one-line Hinglish "Yaani ..."). Numbers and `code` are the same as the English
    text, so L5 holds; the full English statement is the English version, and the editorials quote its key phrases.
  - Custom checkers (any case or any valid answer): is-it-a-permutation and yes-in-any-case (YES/NO in any case;
    yes-in-any-case rejects anything that is not YES/NO and was tested with `yEs`/`no`), pairwise-distinct-blocks (any
    optimal split; it prints block lengths, not cut positions, to keep output under 1 MiB), any-valid-pair (any pair).
  - is-it-a-permutation's TLE wrong memsets a seen array sized by the value limit 10^7 (a memset of 2·10^5 ints per
    test took only 0.16 s for 10^4 tests); the editorial teaches sizing by n. Its largest YES test has n = 120000
    (a 2·10^5 permutation would pass 1 MiB).
  - non-decreasing-fix prints two costs (minimum raise to make it non-decreasing, and strictly increasing) instead of
    the planned yes/no, to show the "+1" difference between the two words.
  - subarray-or-subsequence has no TLE wrong (sum of n ≤ 5000 makes O(n·m) the intended check). pairwise-distinct-blocks'
    clear-per-block TLE wrong is only about 3× its limit. inclusive-range-count's samples skip the brute (ranges of
    10^18); they were checked against a separate big-integer formula.
  - The lesson's "half of all WAs come from misreading" is phrased as "a rough rule from coaching beginners" (no data
    source).

### 20. simulation-and-implementation: done (1 Dec 2026)

- Lesson: 13 sections, 2,525 English words (26% over the 2,000 target, just past the 25% aim; the validator accepts
  it), 5 programs in C++ and Java with identical output (lamps in a circle for 10^18 seconds with a first-seen map; a
  grid robot with a `canStand` helper; a line that re-joins; a wrapping clock), frames@1 dry run (the digit machine
  x → (x·x + 1) mod 10 from 3: repeat at tick 7, cycle of 6, tail of 1, tick 10^18 = digit 5; the lane checked the
  arithmetic), 6 quiz MCQs, 4 interview Q&A, hands-on "the busiest cell on a ring" (9 tests).
- Problems 22/22 (L1 18, L2 4): parking-gate-log, lift-floor-trail, ration-queue-rounds, signal-cycle-wait,
  card-deal-rounds, tank-fill-schedule, paint-robot-cells, clock-hand-angles, cursor-editor-commands,
  spiral-seat-numbers, knockout-bracket-winner, date-after-days, pass-the-parcel-circle, passbook-commands,
  stone-turn-game, gravity-drop-grid, bus-route-load, tile-pattern-check (L1); robot-loop-far-steps,
  state-cycle-shortcut, conveyor-merge-sim, festival-schedule-clash (L2, 40–41 tests). Every editorial has a
  "Checklist from the statement", a "State" part, helper-based C++ and Java code and a "Corner cases" list.
- Validator (v1.1, `--unsafe-local`): 23/23 PASS (2 timing warnings, C references at 251–253 ms). Own parity check:
  0 errors (1 warning: formula-only constraints). Dupes: 0.
- For the reviewer:
  - Machine load: during this chapter the container's load average reached about 57 on 4 cores. The cause was 55
    runaway processes left by a problem agent's local timing of TLE wrongs (`/tmp/wl319`, `/tmp/wp322`), which the
    lane killed before the final run. That load explains the many "over 25% of the time limit" warnings in agent
    runs for chapters 19–20; agents are now told to run such programs under `timeout` and clean up.
  - `date-after-days` was planned as `weekday-after-days`, which S2 (`functions-basics`) already uses; the lane
    updated the `related` lists and editorial lines of clock-hand-angles, signal-cycle-wait and
    state-cycle-shortcut. It jumps whole 400-year cycles of 146097 days; years 1900–9999, d ≤ 10^9.
  - Rules the writers fixed beyond the one-line ideas: parking-gate-log (a freed space goes at once to the front of the
    waiting line; a "leave" for a waiting car means it gives up); knockout-bracket-winner (a "tired" rule: the
    winner's strength drops by floor(loser / 2), so the strongest need not win); stone-turn-game (the output also says
    who emptied each heap); passbook-commands (amounts in paise, the first 3 successful withdrawals free, interest in
    basis points rounded down); cursor-editor-commands (Home/End make two stacks slow, so the reference is an array
    doubly linked list); spiral-seat-numbers (n, m ≤ 10^9, ring index plus binary search).
  - state-cycle-shortcut is Bulgarian solitaire told as a story (a well-known process); its tail of up to about 5700
    nights before a repeat is measured, not proved, and the editorial says so.
  - Some wrongs fail only on large tests (bus-route-load's Java int overflow, pass-the-parcel-circle's Java int
    `idx + s`), and some are Python RE rather than WA where C++ would be undefined behaviour (paint-robot-cells,
    cursor-editor-commands); each editorial says so. cursor-editor-commands' TLE wrong is a Python list (C++
    `string::insert` was only about 1.4× the limit).
  - The lane fixed five sibling descriptions (ration-queue-rounds, pass-the-parcel-circle, gravity-drop-grid,
    tile-pattern-check, spiral-seat-numbers), in both languages.

### 21. cf-800-archetypes: done (1 Dec 2026)

- Lesson: 14 sections, 2,645 English / 2,767 Hinglish words (32% over the 2,000 target, past the 10–25% aim after two
  rounds of cuts; other S3 lessons run 2,439–3,048; the validator accepts it). The curriculum's 8 shapes are taught
  as 6 families (greedy sits with min/max and sorting, digits with counting), each ending with "the first question to
  ask yourself". 5 programs in C++ and Java with identical output (4 worked examples: lamps flipped in neighbour pairs,
  the closest team of k, delete the fewest to make all equal, the matching clock in at most 1440 tries). Dry run:
  coins 1, 3, 4 tabulated by a brute force next to the greedy guess; it breaks at n = 6 (checked: at every n = 4k + 2
  from 6). Misconception: n·n + n + 41 is prime for n = 0..39, and 1681 = 41·41 at n = 40 (checked). 6 quiz MCQs,
  4 interview Q&A, hands-on "steps of two" (8 tests).
- Problems 20/20 (all L1, CF 800): odd-sum-split, parity-swap-sort, equal-after-doubling, min-max-gap-fix,
  sort-and-pair-heights, two-smallest-cost, most-common-colour, count-to-balance, single-out-odd-one,
  greedy-coin-gifts, fewest-moves-to-target, earliest-finish-order, build-yes-array, alternating-string-make,
  distinct-digit-year, digit-sum-steps-small, lucky-digits-count, small-range-brute-pair, triple-under-limit,
  pattern-proof-tiles (30–42 tests each). Every editorial names its archetype and has "The first question to ask",
  small cases by hand, the guess and a proof; every problem has at least 1 wrong that fits all samples and fails only
  on hidden tests.
- Validator (v1.1, `--unsafe-local`): 21/21 PASS, no warnings. Own parity check: 0 errors (1 warning:
  fewest-moves-to-target's constraints are formula-only). Dupes: 0.
- For the reviewer:
  - Quiz 5 of the lesson quotes the circle-chord sequence (1, 2, 4, 8, 16, then 31) as a known fact; it was not
    checked by code.
  - Twists beyond the one-line ideas: two-smallest-cost (the 2 items must come from different stalls);
    most-common-colour (also prints how many colours tie for the most common, because S2–S3 already have several
    "smallest mode" problems); odd-sum-split (negative values); parity-swap-sort (only neighbours with an odd sum may
    swap); equal-after-doubling (minimum moves or -1); fewest-moves-to-target (UP adds any odd number, DOWN subtracts
    exactly 2); earliest-finish-order (ties kept in input order, so the output is unique); build-yes-array (n
    different positive numbers with sum exactly s ≤ 10^18); distinct-digit-year (the special year before and after,
    for y ≤ 9000); lucky-digits-count (the 2 allowed digits are given per test); small-range-brute-pair (area and
    perimeter given, sides ≤ 100); pattern-proof-tiles (dominoes plus 2×2 squares, ways(60) needs 64 bits).
  - Close to older problems, with the twists above: most-common-colour (mode-per-test, most-common-mark,
    top-frequency-value) and single-out-odd-one (odd-one-out-id).
  - distinct-digit-year bounds its search by the largest gap between special years (105), measured over the whole
    finite range rather than proved by hand; the editorial says why that counts.
  - earliest-finish-order's `wrong-unstable-ties.cpp` relies on libstdc++ `std::sort` being unstable on the large
    tests (library behaviour, not a language rule; its `why` says so).
  - pattern-proof-tiles' dry run: for sample n = 1 the loop never runs, so `k` and `cur` have no value in the frames
    (the vars view lists `cur`); the captions only use `n` and `prev1`. The v1.1 gate does not run traces.
  - The C references of min-max-gap-fix and sort-and-pair-heights measured 23–24% of the time limit in agent runs
    under machine load; 0.01–0.03 s alone.
  - The lane fixed one sibling description (min-max-gap-fix → two-smallest-cost), in both languages.

### 22. first-virtual-contest: done (1 Dec 2026)

- Lesson: 13 sections (no dry run, as the spec says), 2,201 English / 2,347 Hinglish words (22% over the 1,800
  target). A small contest template (fast I/O, long long, `solve()` per test; Java `class Main` with FastReader,
  PrintWriter and `out.close()`), formats described in general terms only (no site or problem named), a 2-hour plan,
  the 20-minute rule, a worked penalty table, a toy rating model labelled as not any real site's formula, and an
  error-log template (problem, what I tried, the bug or missing idea, the fix, the lesson). 2 worked examples in C++
  and Java with identical output (the penalty bugs: `int` overflow at 2·10^9; `best = 0` with negative readings).
  7 quiz MCQs, 4 Q&A. Hands-on: how to sit practice sets A and B, plus a graded "passing streak" task whose starter
  keeps counters that are never reset between tests (7 tests).
- Problems 12/12 = 2 fixed practice contests of 6, sat self-timed with the Studio countdown (suggested 8, 10, 15, 20,
  25, 30 minutes):
  - Set A: ticket-lead-changes, double-letter-trim, shelf-gap-groups, pair-total-count, range-rainfall-queries (L1),
    budget-basket-queries (L2).
  - Set B: odd-even-stairs, run-length-check, one-change-distinct, two-seat-boats, halve-the-largest (L1),
    longest-budget-stretch (L2).
  - 37–43 tests each; titles and statements do not name the topic; every editorial opens with the set, problem and
    suggested time, and ends its pitfalls with the mistake most likely to cost a penalty in a live round.
- Validator (v1.1, `--unsafe-local`): 13/13 PASS (1 timing warning: budget-basket-queries' C reference at 256 ms
  while the next chapter's agents were starting). Own parity check: 0 errors (3 warnings: formula-only constraints).
  Dupes: 0.
- For the reviewer:
  - The lesson's contest formats, penalty minutes and rating figures are stated roughly and with hedges; the owner may
    want to check the wording. `hacks` was dropped from `tags.extra` (at most 10).
  - The lane made the 12 contest notes say the same as the lesson's hands-on rule: when the suggested time runs out,
    move on; read hints only when upsolving (the writers had used 3 different "stuck after" times), in both languages.
  - Changes from the plan: pair-total-count counts pairs with a_i + a_j ≥ k (the "= k" task already exists as
    pair-sum-count), so A3 and A4 both start with a sort; range-rainfall-queries also asks for the average over wet
    days only (S4 has the plain range-total task); odd-even-stairs uses jumps of 1 or 3 (parity plus range);
    two-seat-boats is "most pairs with total ≥ S" (the fewest-boats version is a well-known problem; it appears only
    as a follow-up); double-letter-trim is a circular garland; longest-budget-stretch also counts the stretches of
    the best length, and its n was raised to 2·10^5 so the O(n²) wrong clearly TLEs.
  - halve-the-largest's follow-up claims halving the largest each time gives the smallest total; the lane checked the
    argument (each item's saving ceil(x/2) never grows, so taking the largest saving each time is optimal).
  - Size limits (1 MiB per test) cap some large tests: one-change-distinct's largest all-different test has
    n = 140000; range-rainfall-queries and budget-basket-queries use n, q ≤ 10^5.
  - The lane fixed 2 sibling descriptions (ticket-lead-changes and shelf-gap-groups said "this chapter" for problems
    from earlier chapters), in both languages.

### 23. ladder-800: done (1 Dec 2026)

- Lesson: 10 sections (no dry run, as the spec says), 1,587 English / 1,637 Hinglish words (22% over the 1,300
  target). A clue-to-tool map (10 rows; the "range sums → prefix sums" row points ahead to S4), the stage's 10 most
  common traps with a one-line fix each, the upsolve plan and galti-diary template, the C++ and Java trap lists (with
  why Java needs a shuffle before `Arrays.sort` on `int[]`/`long[]`), 3 worked examples in C++ and Java with
  identical output (pairs of equal badges with a hash map; most tasks before the bell with sort + greedy; divisible
  by 6 from a 10^5-digit string), 5 quiz MCQs, 3 Q&A, and a summary that revises S3 as a whole. Hands-on "steady
  steps" (trap: returning early before reading the whole test; 7 tests) sits at the end of section 7, because the
  curriculum's 10 headings have no hands-on heading. `next` is `prefix-sums`, the first S4 lesson.
- Problems 20/20 (all L1, CF 800, `tags.topics` is only `mixed-practice` so the tool stays hidden): balance-sign-check,
  vowel-run-tally, lone-runner-gap, seat-number-walk, exam-rank-list, matching-sock-pairs, big-number-digit-sum,
  cube-sum-search, snack-box-packing, any-valid-split, handshake-total, step-count-ranges, neighbour-equal-count,
  first-seen-order, entry-log-depth, garden-grid-neighbours, savings-target-day, clock-shift-minutes,
  early-exit-reader, heavy-input-sum (33–40 tests each). Every editorial has "The clue in the statement" and ends with
  "The trap this problem trains"; in every problem the trap wrong passes all samples and fails only on hidden tests
  (the samples are shaped for that, and the editorials say so).
- Validator (v1.1, `--unsafe-local`): 21/21 PASS, no warnings. Own parity check: 0 errors, 0 warnings. Dupes: 0.
- For the reviewer:
  - Slugs: the lane's plan named 2 slugs that already existed (bracket-depth-check in S3, clock-after-minutes in S1);
    the writers renamed them entry-log-depth and clock-shift-minutes, and the dupes script is clean.
  - Changes from the plan, to avoid repeating known or existing problems: cube-sum-search counts the pairs (the
    YES/NO form is a well-known Codeforces problem); any-valid-split asks for a left pan heavier by exactly d (the
    equal split is a well-known CSES problem); savings-target-day is a 2-person catch-up race (the prefix +
    `lower_bound` version exists as target-day-prefix; its slug is close to S1's savings-target-days);
    step-count-ranges uses a repeating 7-day plan (multiples-in-a-range exists twice); entry-log-depth is a +/−
    entry log with an unknown starting crowd (bracket balance exists in the stacks chapter).
  - heavy-input-sum: the writer measured that Java `Scanner`, C++ `endl` and Python `input()` stay well inside the
    time limits on the largest inputs that fit in 1 MiB (Scanner 0.4–0.8 s against 2 s), so its trap is the output
    format (all totals on 1 line); the editorial reports the timings and keeps fast I/O as the habit.
  - big-number-digit-sum's Python RE wrong relies on Python's 4300-digit limit for `int()` (Python 3.11+); the lane
    checked the runner images (Dockerfile.runner on Debian bookworm, Python 3.11; judge0 3.12.7).
  - Near older problems, with a different tool or rule: exam-rank-list (three-key-ranking), early-exit-reader (S1
    first-negative-position, an L0 single test), handshake-total (handshake-count, plus a block of teams that never
    meet).
  - The lane fixed 2 sibling descriptions (seat-number-walk → garden-grid-neighbours, lone-runner-gap →
    matching-sock-pairs), in both languages.
