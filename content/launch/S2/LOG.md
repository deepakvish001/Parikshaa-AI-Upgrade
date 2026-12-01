# Lane C2 log: stage S2

## Status (top; updated whenever the lane stops)

Finished 29 Nov 2026, about 20:55 UTC (resumed 18:01 UTC after the usage reset; stopped earlier at 15:00 UTC at five-hour 0.87).

- Chapters done: 21 of 21; all 21 lessons and all their problems are written and PASS
- Problems done: 313 of 313 (validated and pushed)
- Validator: every item PASS, run one batch at a time on the prepared copy; warnings only (some L1 editorials at 2,210-2,485 words, above the 85% floor; a few literal tests over 2 KB; a few timing warnings under machine load)
- Whole-stage checks on content/launch/S2: parity 0 errors, 0 warnings; viz markers OK
- Being written now: none
- For the owner to review: see "Owner review" at the bottom

## How this lane checks its work

- Validator: `npm ci && npm run build` once, then `node scripts/content-validate.mjs <copy>` on a copy of this folder
  made by the lane's prep script: `translations` removed from every item, the manifest's `languages`,
  `text_language` and `tracks[].translations` removed (bundle schema v1 has no such keys yet), and lesson
  `course: "dsa"` changed to `"lang-cpp"` in the copy only (the v1 schema has no `dsa` yet; `lang-cpp` is the stricter
  path: it requires runnable examples and a hands-on task). Run one item set at a time.
- Parity (F1 §3.2, own script, not committed): every Hinglish text key present and non-empty, arrays the same length,
  fenced code byte-equal, the same `##`/`###`/Note/`[[code-tabs]]`/`[[visual:]]` counts, the same digits (error in
  statement, formats, constraints, rules, hints, quiz; warning elsewhere), no Devanagari, length ratio, not a copy,
  Hinglish editorial headings and word count, a `.hg.md` twin for every base `.md`.
- Viz markers (F2 §3.2, own script): the `# viz:` ids in the Python reference equal the `// viz:` ids in the C++ and Java
  references and the visual's `steps`; `watch` names appear in the Python reference; `input.test` is a sample.
- A rough dry-run stand-in harness (scratchpad `agent-h/vizsim.py`, by a subagent) snapshots after each marked line so captions can be checked before the real harness exists.
- A local mini-judge (own script) for subagents: builds every test, runs the input validator, checks references, brute,
  wrong solutions and starters, and input sizes, before the validator runs.

## Decisions taken in this lane (for the coordinator to copy into the tracker's "Faisle" if agreed)

1. **Test group names.** FACTORY §3 names `basic, edge, corner, hard, long`; the dsa-problem schema only allows
   `samples, minimal, boundary, edge, random_small, random_large, anti, output_edge`, and the validator needs those.
   Mapping used: basic → `minimal` + `random_small`, edge → `edge`, corner → `boundary` + `output_edge`,
   hard → `anti`, long → `random_large`.
2. **Input size.** Every test input and output stays under 900 KB (the runner returns at most 1 MiB; a 100,000-line
   test failed with OLE). So `t ≤ 2·10^4` when a line has 3 numbers.
3. **L0 editorial.** FACTORY's 1,000–1,500 words is used (`target_words: 1000`, form standard), with both
   `### Brute force` and `### Optimal`, because today's validator requires both (the DSA-CP §5d L0 exemption is not in
   the validator yet).
4. **Base language.** `text_language: "en"` with `translations["hi-Latn"]`, as FACTORY says (DSA-CP §5d said S0–S2
   statements in `hi-Latn`; FACTORY is newer).
5. **Module titles.** The track's base module titles are English ("Functions: build your own tools", "Arrays: one name,
   many boxes", "Strings and characters", "A first taste of recursion, and the foundations revised"); the dsa-cp.json
   Hinglish titles are in `tracks[].translations["hi-Latn"].modules`. `placement.module` uses the English title.
   Positions restart in each module: a chapter's lesson at p, its problems at p+1, p+2, ...
6. **Worked examples and the 6-block limit.** A lesson section holds at most 6 code blocks (3 examples in C++ and Java).
   So in each chapter the first worked examples sit inside the concept sections that teach them, and the
   "Worked examples (C++ and Java)" section holds the last 3.
7. **Lesson dry runs** use `parikshaa.visual/frames@1` (authored) with `check.code` naming the lesson code block whose
   output the frames follow; problem dry runs use `parikshaa.visual/trace@1` on `samples-1`.
8. **Undefined behaviour in C++ wrong solutions** (`% 0`, out-of-bounds reads) is marked `expect: "FAIL"`, not `RE`: the runner may give WA, RE or TLE.
9. **Java input.** S2 starters and references use a small `In` class (BufferedReader + StringTokenizer) at the bottom of
   the file, never `Scanner`.
10. **One slug per problem in the bundle** (coordinator, 30 Nov 2026, content import review). Two different problems
   were both `auto-fare-meter` / "Auto fare meter" (functions-basics: fare by whole kilometres; story-to-code: metres
   and waiting minutes), so the import failed one of them. The story-to-code one is now `auto-fare-and-waiting`,
   "Auto fare and waiting" / "Auto ka fare aur waiting", and the six story-to-code problems that listed it in
   `related` point to the new slug. Validator on content/launch/S2 (`--no-run`): 334/334.
11. **One slug and one title across the stages** (coordinator, 30 Nov 2026, before the first staging import). Each
   stage is its own import, and a slug an earlier stage already put on the site fails the later copy. Five S2
   problems had an S0 or S1 problem's slug; each is a different problem from the earlier one (recursion or helper
   functions, `t` cases, a whole line), so each has a new slug, folder and title, and S2's `related` lists and dry-run
   ids follow: `collatz-steps` → `collatz-steps-recursive` "Collatz steps, recursively" (S1 keeps "The number
   train"); `product-of-digits` → `product-of-digits-recursive` "Product of digits, recursively" (S1: "The lucky
   ticket score"); `strong-number-check` → `strong-number-helpers` "Strong numbers with helper functions" (S1: "The
   ferry number game"); `vowel-or-consonant` → `line-vowel-consonant-count` "Vowels and consonants in a line" (S1: "The
   letter tile game"); `cricket-score-line` → `cricket-ball-by-ball-score` "Cricket score, ball by ball" (S0: "Gully
   cricket score slate"). `factorial-mod` keeps its slug but is now "Factorial modulo a prime, recursively", as S1's
   `factorial-mod-prime` has the plain title. Hinglish titles changed with them. `node
   scripts/content-launch-dupes.mjs` checks every stage for this. While checking: `collatz-steps-recursive`'s
   generator took 10.8 s for `202 5000 1 1000000 long` (the runner's producing limit is 10 s, so the import's
   `produce` gates would fail it); it now remembers each start's path (same output for every argument list,
   1.4 s). Full gates (`--unsafe-local`) on the four changed chapters: every renamed and edited item passes;
   `two-word-anagram-groups` and `vowel-free-tweets` (not changed here) fail only because their Python brute takes
   4.6 s and 5.1 s on `output_edge-2` against 3 s. The import does not run brutes, but the lane should speed them up
   or shrink that test. Local import (built CLI, `--publish --gates produce`, S0 then S1, S2, S3 into one site on a
   local Postgres): 37/37, 304/304, 334/334, 189/189 passed and live, no slug clash.

## Chapters

| # | Chapter | Lesson | Problems done / target | Validator | Notes |
|---|---|---|---|---|---|
| 25 | functions-basics | written, PASS | 14 / 14 | lesson + 14 problems PASS (each 25-26 tests, 3-4 wrong solutions caught); parity 0 errors; viz markers OK | done |
| 26 | math-with-functions | written, PASS | 16 / 16 | lesson + 16 problems PASS (12 L0, 4 L1 with 2,500-word editorials); parity 0 errors; viz OK | done |
| 27 | dohraao-functions | written, PASS | 13 / 13 | lesson + 13 problems PASS (10 L0, 3 L1; two L1 editorials at 2,421 and 2,473 words, a warning under the 2,500 target but above 85%) | done |
| 28 | arrays-intro | written, PASS | 16 / 16 | lesson + 16 problems PASS (all L0, 25-27 tests each, 3 wrong solutions caught each); parity 0 errors; viz OK | done |
| 30 | structs-and-classes-basics | written, PASS | 10 / 10 | lesson + 10 problems PASS (8 L0, 2 L1 at 2,328 and 2,390 words, a warning under the 2,500 target but above 85%); parity 0 errors; viz OK | done |
| 31 | array-traversal-patterns | written, PASS | 19 / 19 | lesson + 19 problems PASS (16 L0, 3 L1; longest-same-run editorial 2,445 words, a warning under the 2,500 target but above 85%); parity 0 errors; viz OK | done |
| 32 | array-modification | written, PASS | 16 / 16 | lesson + 16 problems PASS (12 L0, 4 L1 at 2,235-2,504 words, warnings under the 2,500 target but above 85%); parity 0 errors | done |
| 33 | frequency-arrays | written, PASS | 16 / 16 | lesson + 16 problems PASS (12 L0, 4 L1 at 2,356-2,469 words, warnings under the 2,500 target but above 85%); parity 0 errors; viz OK | done |
| 34 | two-d-arrays | written, PASS | 16 / 16 | lesson + 16 problems PASS (12 L0, 4 L1 at 2,411-2,823 words); parity 0 errors; viz OK | done |
| 35 | dynamic-arrays | written, PASS | 12 / 12 | lesson + 12 problems PASS (10 L0, 2 L1); parity 0 errors; viz OK. The two L1 starters already hold the reading code (getline / list of lists); move it out if the learner should write it | done |
| 36 | story-to-code | written, PASS | 14 / 14 | lesson + 14 problems PASS (10 L0, 4 L1 at 2,322-2,469 words, warnings under the 2,500 target but above 85%); parity 0 errors; viz OK | done |
| 37 | dohraao-arrays | written, PASS | 15 / 15 | lesson PASS, 15 problems PASS (from here the starter is only the skeleton) | done |
| 29 | scope-and-parameter-passing | written, PASS | 12 / 12 | lesson + 12 problems PASS (10 L0, 2 L1 at 2,479 and 2,485 words, a warning under the 2,500 target but above 85%); parity 0 errors; viz OK | done |
| 38 | characters-and-ascii | written, PASS | 14 / 14 | lesson PASS (10 code blocks, 2 hands-on, 7 quiz), 14 problems PASS | done |
| 39 | strings-basics | written, PASS | 16 / 16 | lesson PASS (10 code blocks, 2 hands-on, 8 quiz), 16 problems PASS | done |
| 40 | string-patterns | written, PASS | 17 / 17 | lesson PASS (10 code blocks, 2 hands-on, 7 quiz), 17 problems PASS | done |
| 41 | string-building-and-lines | written, PASS | 12 / 12 | lesson PASS (8 code blocks, 2 hands-on, 7 quiz), 12 problems PASS | done |
| 42 | dohraao-strings | written, PASS | 15 / 15 | lesson PASS (6 code blocks, 6 quiz, 6 Q&A; no hands-on, like dohraao-arrays), 15 problems PASS | done |
| 43 | recursion-intro | written, PASS | 18 / 18 | lesson PASS (12 code blocks, 2 hands-on, 8 quiz), 18 problems PASS | done |
| 44 | recursion-arrays-strings | written, PASS | 14 / 14 | lesson PASS (10 code blocks, 2 hands-on, 7 quiz), 14 problems PASS | done |
| 45 | dohraao-foundations | written, PASS | 18 / 18 | lesson PASS (8 code blocks, 8 quiz, 6 Q&A; no hands-on), 18 problems PASS | done |

## Pictures needed

None so far (S2 uses text and dry runs).

## Owner review

- `bus-stop-gap`: markers widened to -2·10^9..2·10^9 so the gap (up to 4·10^9) really overflows a 32-bit int; with ±10^9 the int trap could not happen.
- `mirror-number-check`: n up to 4·10^9 (not 2·10^9) so the int-reverse wrong solution really fails; `weekday-after-days` Java wrong solution is RE (Integer.parseInt on k > 2^31 − 1).
- PR #103's `deploy` check (Vercel staging preview) fails on the free plan's 100-deploys-per-day cap, not on this content; frequent content pushes use up that quota.
- `biggest-jump` and `nearest-to-target` use values in ±2·10^9 (not ±10^9) so the int-difference wrong solution really overflows, as in `bus-stop-gap`.
- Some validator runs warn that a C/C++ reference took over 25% of its time limit (about 350 ms on O(n) code). These ran while five subagents were busy on the same small machine; re-check timing on the real runner.
- `missing-ticket`: in Java, n·(n + 1) wraps from n = 46341, but for some larger n (10^5 included) the wrap happens to give the right answer, so the int wrong solution is caught by tests at n = 46341, 50000, 60000 and 65536.
- `rarest-in-range` is close to `least-common-value` (both: the value with the smallest positive count); it differs by the L..R range and by printing -1 when nothing in the range appears. Keep both, or drop one.
- `electricity-slab-bill` allows up to 10^9 units (not 10^7) so the bill really needs 64-bit.
- dohraao-arrays limits made smaller than first planned so every test stays under 900 KB: merge-attendance n, m ≤ 5·10^4; people-per-hour n ≤ 10^5; rotate-the-roster sum of n ≤ 5·10^4; bookshelf-queries q ≤ 3·10^4 (not 2·10^5).
- characters-and-ascii: code-of-a-char and letter-positions overlap (both map letters to positions); the editorials differ, but the owner may want one swapped. Same for string-patterns count-vowels-consonants vs characters-and-ascii line-vowel-consonant-count (was vowel-or-consonant).
- string-patterns letters-to-make-anagram: total length ≤ 8·10^5 (not 10^6) to keep tests under 900 KB; can-form-palindrome and almost-palindrome-pairs sum of lengths ≤ 5·10^5; decode-run-pairs codes ≤ 8·10^5 chars in total.
- recursion problems keep depth ≤ 5000 so Java on its default stack is safe; worth one check on the real runner (minijudge ran Java with -Xss64m). ackermann-small adds "answers of one test sum to ≤ 1500" so the plain-recursion Python reference stays fast (v2, 1 Dec 2026: A(m, n) ≤ 1000 and sum ≤ 1500, was 4000 and 6000; on Python 3.11 its deep recursion maps and unmaps stack memory about 141k times in the A(2, 1998) test, which gVisor makes slow, and staging's S2 import stalled on this item; the heaviest test now does about 9k). fast-power-mod t ≤ 10^4 (not 10^5) to keep input under 900 KB; its starters leave the negative-b / b mod m fix as a TODO so the harness does not give the trap away. fibonacci-calls-count keeps t ≤ 10 because the Python reference needs about 1.6 s (limit 3 s): check timing on the real judge.
- dohraao-foundations: kirana-ledger n ≤ 3·10^4 and cricket-team-pick sum of n ≤ 3·10^4 (not 10^5), to keep inputs under 900 KB. railway-platform-clash and report-card-ranks-free keep their stated maximums, but the largest tests are smaller (n = 7·10^4 and 10^5) because of the 900 KB cap; the railway "HH·100+MM" wrong only fails through a 1441-box array (RE).
- C++ wrong solutions that die by an uncaught exception (std::out_of_range) show up as WA in the validator, not RE; they use expect "FAIL" (starts-and-ends-with, column-of-words). The runner may want to report these as RE.
- string-building-and-lines: the four L1 editorials are 2,228-2,350 words (above the 85% floor); build-the-staircase editorial names O(n^2) although the name is taught in S3.
- `copy-before-sort-free` (scope chapter) was renamed `squares-on-a-copy` to match its title.
- `solve()` is already written in the S2 starters as part of the I/O harness; only the helper functions are TODO. Change if the learner should write solve() too.
- `buses-meet-again` has a C++ wrong solution that names its own `lcm` and so calls `std::lcm<int>`; it is caught only when C++ is compiled as C++17 or later (true on our runner).
- For problems whose slow brute force cannot finish values near 10^9, `brute.py` uses a different correct method (school prime factors, or the formula without a helper); the editorial still explains the slow idea. Boundary values then sit in groups the brute does not run (boundary, random_large, anti).
- C++ wrong solutions that rely on signed int overflow are WA with g++ -O2 here; signed overflow is undefined in C++, so on another compiler they could behave differently.
