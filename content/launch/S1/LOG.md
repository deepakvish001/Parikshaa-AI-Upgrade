# S1 log (content lane C1)

**Status (30 Nov 2026, 00:30 UTC): S1 done.**
- Chapters: 19 / 19 (chapters 6–24), each with its lesson and all its problems.
- Problems: 285 / 285. Lessons: 19 / 19.
- Validator: a full run over the whole S1 bundle gave 303 / 304 at first. The Java reference of `t-cases-even-or-odd` timed out on its biggest test under the load of the full run. I changed it to build the output in a `StringBuilder`; the chapter run is now 13 / 13 PASS. So S1 is 304 / 304, with warnings only (L1 editorials under 2,500 words, Java references over 50% of the time limit, lesson word aims). Parity is 0 errors over all 304 items (and 37 / 37 for S0).
- CI note: the PR's `deploy` check failed from c56ca16 for a while, because Vercel's free plan allows 100 deployments a day and the frequent work-in-progress pushes used them up. It is not a content error. After that, pushes were made once per finished chapter.
- Owner to review:
  - lessons under their word target (overflow, if-else, logical, else-if, dohraao-decisions), and lessons over it (nested-loops, pattern-printing);
  - about 20 L1 editorials at 2,200–2,490 words (target 2,500, minimum 2,125);
  - the runner reports signal crashes (SIGFPE, SIGABRT) as WA, not RE; about 20 wrong solutions expect TLE (please confirm the runner reports it as TLE);
  - Java references at over 50% of the time limit on the biggest tests in `multiple-test-cases` (JVM start-up); worth a check on the real judge;
  - the validator says `valid-date-check` reads very like `else-if-and-switch/next-date` (same date rules; one checks a date, the other gives the next date);
  - L1 problems close to well-known contest ideas (`t-cases-steps-to-zero`, `t-cases-cheapest-total`), and some near-duplicates inside S1 listed in the chapter notes below.

## Chapters

| # | Chapter | Lesson | Problems done / target | Validator | Parity | Notes |
|---|---|---|---|---|---|---|
| 6 | `variables-and-data-types` | ✅ ~1,870 words, 10 MCQ (5 on S0), 5 examples, swap dry run, 2 hands-on | 14 / 14 (A 4, B 6, C 3, D 1) | PASS 15/15 | 0 | |
| 7 | `reading-input` | ✅ ~1,760 words, 7 MCQ, 5 examples, 2 hands-on (learner writes the reads) | 14 / 14 (A 4, B 6, C 3, D 1) | PASS 15/15 | 0 | Starters are empty shells: the learner writes the reads |
| 8 | `arithmetic-operators` | ✅ ~1,790 words, 8 MCQ | 16 / 16 (A 5, B 6, C 3, D 2) | PASS 17/17 | 0 | |
| 9 | `overflow-and-big-numbers` | ✅ ~1,520 words (under the 1,800 target), 8 MCQ | 14 / 14 (L0 12: A 4, B 5, C 3; L1 2) | PASS 15/15 (2 warnings: L1 editorials 2,300 and 2,212 words, under 2,500) | 0 | Lesson: expand later |
| 10 | `casting-and-math-functions` | ✅ ~1,760 words, 7 MCQ | 12 / 12 (A 4, B 5, C 2, D 1) | PASS 13/13 | 0 | Decimal answers: validators reject exact rounding ties with integer checks |
| 11 | `dohraao-variables-io` | ✅ ~1,350 words, 6 MCQ, 3 mixed examples | 14 / 14 (L0 12: A 3, B 5, C 4; L1 2) | PASS 15/15 (2 warnings: L1 editorials 2,244 and 2,345 words, under 2,500) | 0 | |
| 12 | `if-else-basics` | ✅ ~1,430 words (under the 1,800 target), 8 MCQ | 18 / 18 (A 5, B 6, C 5, D 2) | PASS 19/19 | 0 | Lesson: expand later |
| 13 | `logical-operators` | ✅ ~1,550 words (under 1,700), 7 MCQ, leap-year dry run, 2 hands-on | 14 / 14 (A 4, B 5, C 4, D 1) | PASS 15/15 | 0 | |
| 14 | `else-if-and-switch` | ✅ ~1,470 words (under 1,700), 7 MCQ, slab-bill dry run, 2 hands-on | 12 / 12 (A 4, B 4, C 3, D 1) | PASS 13/13 | 0 | |
| 15 | `dohraao-decisions` | ✅ ~1,010 words (under the 1,300 target), 6 MCQ, 3 mixed examples, decision table | 15 / 15 (L0 12: A 3, B 5, C 4; L1 3) | PASS 16/16 (lesson warning: 1,011 words, under the 1,200 aim) | 0 | Expand later |
| 16 | `while-loop` | ✅ ~1,600 words, 8 MCQ, digit-sum dry run, 2 hands-on | 16 / 16 (A 4, B 6, C 4, D 2) | PASS 17/17 | 0 | Example 4 uses if before loops are taught to the end, which is fine: if comes before this module |
| 17 | `for-loop` | ✅ ~1,660 words, 8 MCQ, doubling-series dry run, 2 hands-on | 16 / 16 (A 4, B 6, C 4, D 2) | PASS 17/17 | 0 | |
| 18 | `loop-tracing-and-off-by-one` | ✅ ~1,770 words, 8 MCQ, max-invariant dry run, 2 hands-on (fix an off-by-one) | 12 / 12 (L0 10: A 3, B 4, C 3; L1 2) | PASS 13/13 (2 warnings: L1 editorials 2,353 and 2,488 words, under 2,500) | 0 | |
| 19 | `digit-problems` | ✅ ~2,000 words (lessonlib count, incl. tables/code/Q&A), 7 MCQ, 5 examples, palindrome dry run, 2 hands-on (binary to decimal) | 20 / 20 (L0 18: A 5, B 6, C 5, D 2; L1 2) | PASS 21/21 (2 warnings: L1 editorials 2,233 and 2,230 words, under 2,500) | 0 | Base conversion prints left to right using the biggest power, so no arrays; Example 3 has a small for inside a while |
| 20 | `break-continue-do-while` | ✅ ~1,680 words, 6 MCQ, 4 examples, prime-flag dry run, 2 hands-on (break → continue fix) | 12 / 12 (A 3, B 4, C 3, D 2) | PASS 13/13 | 0 | Prime check uses `d < n` for simplicity |
| 21 | `nested-loops` | ✅ ~2,760 words (lessonlib count, over the 1,800 target; prose ~2,150), 7 MCQ, 5 examples, stop-both-loops dry run, 2 hands-on | 18 / 18 (A 4, B 6, C 5, D 3) | PASS 19/19 | 0 | Trim later if the target is a ceiling |
| 22 | `pattern-printing` | ✅ ~2,300 words (lessonlib count, over the 1,800 target), 6 MCQ, 5 examples, pyramid dry run, 2 hands-on (right-aligned triangle) | 20 / 20 (A 3, B 4, C 11, D 2) | PASS 21/21 | 0 | Hands-on starter fails only on leading spaces: needs a runner that keeps them |
| 23 | `multiple-test-cases` | ✅ ~1,860 words (lessonlib count, target 1,700), 6 MCQ, 4 examples, reset-per-case dry run, 2 hands-on | 12 / 12 (L0 10: A 2, B 3, C 3, D 2; L1 2) | PASS 13/13 (warnings: L1 editorials 2,305 and 2,201 words; 4 Java references over 50% of the time limit on the biggest tests) | 0 | Java output uses `println` as the json's java_notes say (big output is in S2) |
| 24 | `dohraao-loops` | ✅ ~1,450 words (target 1,300), 6 MCQ, 4 mixed examples (one in the patterns section: max 6 code blocks per section), savings dry run | 16 / 16 (L0 12: A 3, B 4, C 5; L1 4) | PASS 17/17 (4 warnings: L1 editorials 2,261–2,468 words, under 2,500) | 0 | The practice section says 16 problems (12 + 4 stretch); keep it true when the problems are written |

## Notes for reviewers

- C++ signed overflow is undefined behaviour, so no runnable C++ block in the lessons relies on it. The wrapped values are shown only as text (Java's -1794967296 is the defined result).
- Doubles: every lesson prints them with a fixed format (`fixed << setprecision(2)` / `printf("%.2f%n")`), because C++ prints `7` where Java prints `7.0`. Verified: 2.675 formats to `2.67` in C++ and `2.68` in Java, and `round(-2.5)` is -3 in C++ but `Math.round(-2.5)` is -2 in Java. The lesson teaches this, and the tests avoid such values.

- `variables-and-data-types`:
  - Where C++ reads a value too big for `int`, `cin` fails quietly and sets the value to 2147483647. Every later read is then skipped. The program still ends normally, so the verdict is WA, while Java's `nextInt()` gives RE. The editorials explain both.
  - In `exchange-house-captains` and `train-coach-reverse`, printing the values in a different order without swapping also passes. The editorials say so and explain why the swap still matters.
  - Some editorials mention subtraction in follow-ups and side notes. Subtraction is formally taught in the next chapter.

- `overflow-and-big-numbers`:
  - Several wrong solutions compute in `int` and store in 64-bit. That is signed overflow (undefined behaviour), but each one can only print a value that fits in `int`, while every caught test's true answer is above 2^31 − 1, so they fail whatever the compiler does. Two C wrong solutions (`%d` with a `long long`, in `field-area-64bit` and `total-paise-from-rupees`) depend on x86-64 printing; a judge on another platform could differ.
  - `stacked-boxes-volume`: the starter reads the sides as `int` on purpose (each side fits; the skill is placing `1LL` first). The statement says so.
  - `total-paise-from-rupees`: the Java `nextInt` wrong solution expects RE (parse error).
  - The L1 editorials `chessboard-squares-big` (2,300 words) and `handshakes-big` (2,212) are above the 2,125 minimum but under the 2,500 target.

- `dohraao-loops`:
  - Bounds lowered for Python speed: `t-cases-primes-in-range` (sum of range lengths ≤ 10^5), `binary-palindromes-count` (n ≤ 2·10^5), `next-same-digit-sum` (n ≤ 10^5; the editorial proves at most 9n tries).
  - `fewest-coins-greedy` uses a `switch` to pick each denomination (no arrays yet); greedy is checked optimal for this note set against a DP up to 20,000. The "one note at a time" loop was too fast to fail, so it is the brute, not a wrong solution.
  - TLE wrong solutions: `is-triangle-number` (int total wraps, relies on signed overflow), `happy-number-steps` (no stop at 4; sum not reset), `kaprekar-routine-steps` (leading zeros dropped), `next-same-digit-sum` (digits taken from the loop variable).
  - `sentinel-min-max-average` also rejects averages that would print as `-0.00`.
  - Overlaps worth a look: `pair-gcd-total` vs `nested-loops/coprime-pairs-count`; `fewest-coins-greedy` vs `arithmetic-operators/notes-change-breakdown`.

- `nested-loops`:
  - Where the required method is the O(n²) double loop (`dice-pair-total`, `grid-product-sum`, `row-sums-times-table`, `first-product-pair`), the editorial's "Brute force" is that submitted method and "Optimal" is the shortcut; `brute.py` holds the shortcut as the checker.
  - `perfect-numbers-list`: n ≤ 50,000 for Python speed; the "square root added twice" mistake cannot be caught by any test (checked up to 2·10^6), so another wrong solution replaced it.
  - `coprime-pairs-count`: the Python reference takes ~1.2 s at n = 2000 (3 s limit); lower to 1500 if the judge is slow.
  - `two-coin-ways` has a TLE wrong solution (two full nested loops).
  - Themes close to each other: `perfect-numbers-list` and `amicable-pairs-list` (divisor sums), `list-all-pairs` and `round-robin-fixtures` (every pair once).

- `pattern-printing`:
  - Every statement shows the pattern for a small n as a text block (an exception to the no-example-block rule, because a picture is the spec).
  - References print no trailing spaces; the exact checker would forgive them anyway. Leading spaces always matter.
  - `floyd-number-triangle` and `star-diamond` repeat ideas the lesson shows (counter triangle, diamond) with new stories and different n.
  - `palindrome-number-pyramid` (n ≤ 9) repeats some test inputs, as the range is tiny.
  - `pascal-triangle-rows`: int first overflows at row 31; tests at n = 30, 31 and 40 cover it.
  - `spiral-number-square` fills the spiral with a per-cell formula (no arrays); the editorial derives it.

- `multiple-test-cases`:
  - Starters are empty shells (the learner writes all reading, including T), like `reading-input`.
  - Bounds were lowered for time and the 1 MiB limits: `t-cases-is-prime` T ≤ 500, `t-cases-reverse-each` T ≤ 2·10^4, `t-cases-gcd-of-list` sum of n ≤ 4·10^4; other big tests use fewer full-size values.
  - The validator warns that 4 Java references take over 50% of the time limit on the biggest tests (JVM start-up plus `println` per case); worth a check on the real judge.
  - `t-cases-steps-to-zero` and `t-cases-cheapest-total` follow well-known contest ideas (subtract 1 or divide by k; single vs pack price). The text, stories and tests are our own, but the owner may want to judge whether that is different enough.
  - `t-cases-count-passes` was renamed from `t-cases-count-above-average` to match its task.

- `break-continue-do-while`:
  - Python has no do-while: the references use `while True:` with a `break` at the end, and the statements say so.
  - `skip-negative-sum` prints the total and the count (a 0 adds nothing to a sum, so a "zero skipped" mistake needs the count to show).
  - `pin-three-tries`: the "4 tries" wrong solution is in Python (expects RE); in C++ the same bug would pass, which the editorial explains.
  - TLE wrong solutions: `smallest-divisor-break` (loop to n; Java `int d`), `skip-multiples-of-three` (continue before `i++` in a while), `next-prime-after` (flag never reset), `skip-negative-sum` (continue skips the update).
  - `next-prime-after` and `goldbach-smallest-pair` use a loop inside a loop before the nested-loops chapter; the statements say so.

- `digit-problems`:
  - `swap-first-last-digit`: n goes up to 2·10^9 (not 10^9) so the swapped value can really pass 2^31 − 1.
  - `armstrong-number-check`: a `pow()` wrong solution was dropped, because g++ `pow(d, k)` was exact for every digit and power tested; the editorial still warns about it.
  - `decimal-to-octal`: the Java `int p` wrong solution expects TLE (p wraps to 0 and the loop never ends).
  - `ones-in-binary-total`: the Python reference takes about 1.3 s at n = 10^6 (3 s limit); a slower judge could be tight for Python learners.
  - `palindromes-in-range`, `ones-in-binary-total`: a `while` inside a `for` is used before the nested-loops chapter; the statements say so.

- `loop-tracing-and-off-by-one`:
  - `fix-the-sum-loop` and `fix-the-average-loop` are fix-the-bug problems: the starter is the buggy program (as in S0 `debug-line-left`).
  - `every-kth-number` limits the output to 100,000 numbers (`n / k` ≤ 100000), and `running-minimum-print` caps n at 50,000, both for the 1 MiB output limit.
  - `trace-doubling-loop` (Java `int x`) and `snail-climb-days` (day-by-day loop) have wrong solutions that expect TLE.
  - `fix-the-average-loop` overlaps in topic with `for-loop/average-of-marks` (same int-division trap, but framed as a two-bug fix).

- `for-loop`:
  - Runner limits are 1 MiB for input and for output. Some full-range tests therefore use n = 80,000–90,000 instead of 10^5. `running-total-print` and `arithmetic-steps-list` cap n at 50,000, because their full output at 10^5 went over 1 MiB (OLE).
  - `count-divisors-fast`: two wrong solutions expect TLE (loop to n; Java `int i` whose `i*i` wraps and never stops).
  - `alternating-sum-n`: the answer fits in `int`; 64-bit is used as a habit, so there is no overflow test.
  - Renamed by the coordinator (1 Dec 2026, after the staging import refused it): the DSA starter pack, which the
    staging demo site took in, has a problem at `best-streak-sum` ("Best streak"), and the import refuses a slug a
    problem that was not uploaded has. This chapter's problem (Dimpy's juice stall, the results read in a loop) is now
    `juice-stall-best-streak` (folder too), "Juice stall best streak" / "Juice stall ki sabse achhi streak";
    `longest-rising-run` points to it in `related` and both editorials, and so do `best-single-trade`'s editorials.
    Those two problems were live on staging at version 1 (run 46592995328), and the import refuses changed content
    at a published version, so both are now version 2.
    `node scripts/content-launch-dupes.mjs` now also checks every stage against every starter pack's addresses.
    Validator: S1 `--no-run` 304/304; full gates (`--unsafe-local`) on the renamed problem: PASS.

- `while-loop`:
  - Two wrong solutions expect **TLE**: `gcd-by-remainder` (subtraction method) and `savings-target-days` (Java `int` money never reaches a target above 2^31 − 1). Please confirm the real runner reports time limits as TLE.
  - `biggest-and-where` uses n ≤ 50000 (not 10^5) to keep test inputs under 1 MiB; `sum-until-zero` keeps big-value inputs under 1 MiB the same way.
  - `first-power-over-limit`: the reference checks `p <= L / a` before multiplying; overflow tests are inputs where the plain multiply really wraps.
  - `collatz-steps`: the true maximum value for n ≤ 10^6 is 56991483520 (n = 704511), so 64-bit is needed; the Java `int` wrong solution gets WA (and on some inputs also loops).
  - C `%d` int-read wrong solutions rely on glibc keeping the low 32 bits, as before.

- `dohraao-decisions`:
  - `middle-of-three`: the overflow wrong solution is `long sum = a + b + c;` with int inputs (plain Java int wraps back to the right answer, so that form would not fail).
  - `attendance-eligibility`: `full || f == 1 && pct60` without brackets is correct (&& binds first), so the bracket wrong solution places brackets wrongly instead.
  - `sort-three-numbers`: `>=` instead of `>` never breaks (brute-checked), so it is not a wrong solution.
  - `hand-game-winner` (9 possible inputs) repeats some test inputs on purpose.
  - The three L1 editorials are 2,542 to 2,851 words (above the 2,500 target).

- `else-if-and-switch`:
  - Python has no classic `switch`: the Python references and starters of the switch problems use an `if`/`elif` ladder, and the statements say so.
  - `triangle-type`: sides go up to 2·10^9 so the `int` sum mistake is real.
  - `sign-of-number-ladder`: the C `%d` wrong solution relies on glibc keeping the low 32 bits.
  - `calculator-switch`: the no-zero-check C++ wrong solution dies with SIGFPE, so `expect` is `FAIL` (runner issue as before).
  - `income-tax-slab` uses a made-up slab table, and says so.

- `logical-operators`:
  - `triangle-valid-sides`: sides go up to 2·10^9 (not 10^9) so an `int` pair sum really overflows; the statement says so.
  - `safe-divide-check`: the C++ wrong solution that divides first dies with SIGFPE, reported by the runner as WA, so `expect` is `FAIL` (same runner issue as before); the Java one expects RE.
  - `exam-entry-both-docs` (4 possible inputs) and `vowel-or-consonant` (26) repeat some test inputs; each repeat is labelled for the wrong solution it catches.
  - Some brute solutions use Python features the learner has not met (`elif`, `datetime`, strings); they are checkers only.

- `if-else-basics`:
  - `bigger-of-two-if`: inputs use the full 32-bit range (not ±10^9) so the `if (a - b > 0)` int wrong solution can really fail; the statement explains the range.
  - `parking-fee-hours`: a `< 60` wrong solution cannot be caught (both branches give 20 at m = 60), so it was left out; the editorial says why.
  - `compare-two-fractions`: an anti test where the two fractions are equal as doubles but differ exactly (cross products differ by 1).
  - `clock-12-hour` pads with an `if` per number, since `%02d` is not taught in the lesson.
  - Six items were missing `statement_rules.output_when_empty`; added in both languages.

- `dohraao-variables-io`:
  - `name-age-next-year` and `metro-card-recharge`: the Java wrong solutions expect RE (`next()` then `nextInt()` meets a word; `nextInt` on a 64-bit value).
  - `distance-time-minutes`: the largest value fits in `int`; references use 64-bit as a habit, so there is no overflow test. Exact halves round up by the statement's rule (integer formula), so no tie check is needed.
  - `simple-interest-total`: the anti test `2000000 11 1` catches no wrong solution (a control case).
  - `clock-hands-angle`: the C reference uses `(x + y − |x − y|) / 2` for min, since the learner has no `if` yet.
  - `water-tank-fill-time`: the C `int`-read wrong solution relies on glibc `scanf("%d")` wrapping.

- `casting-and-math-functions`:
  - `smaller-and-larger`: with bounds ±10^9 the `(a + b ± |a − b|) / 2` trick cannot overflow `int`, so the wrong solution there is the integer `/ 2` cut on odd sums instead of an overflow one.
  - The C references for `smaller-and-larger` and `temperature-change-abs` use `a < b ? a : b` (C has no `min` for `int`); a code comment says it is a short `if`.
  - `perfect-square-side`: the Java `nextInt` wrong solution expects RE (parse error), not WA.
  - `floor-division-negatives` and `minutes-rounded-hours`: `int` is safe for every allowed input, so there is no overflow test; the editorials say why.

- `reading-input`:
  - I fixed `constraints_structured` entries that used `int32` or `min_length`/`max_length`. For a string, `min`/`max` now mean its length, and the `note` says so.
  - `values-across-lines`: a C++ wrong solution that crashes with an uncaught `std::invalid_argument` from `stoi` is reported by the runner as **WA**, not RE. It is the same signal-reporting issue as the SIGFPE in S0 `tiffin-share-zero-divide`, so `expect` is `FAIL`. **For the platform:** the runner may not report deaths by signal (SIGFPE, SIGABRT) as runtime errors.
  - `full-address-line` allows 2 spaces in a row on purpose, which a browser may render as one space inside inline code.

## Pictures needed

None so far.
