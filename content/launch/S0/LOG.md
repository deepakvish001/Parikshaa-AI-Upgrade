# S0 log (content lane C1)

**Status (29 Nov 2026): S0 done.** 5 / 5 chapters, 32 / 32 problems, 34 MCQ. Validator on the stage bundle: 37 / 37 PASS (runner gates checked chapter by chapter). Parity: 0 errors.

Branch `claude/learn-v2-content-s0s1`. Target: 5 chapters, 32 problems (all L0), 34 MCQ.

## Chapters

| # | Chapter | Lesson | Problems done / target | Validator (copy without `translations`) | Parity | Notes |
|---|---|---|---|---|---|---|
| 1 | `how-to-learn-coding` | ✅ en + hi-Latn, ~2,100 words en, 5 MCQ, 1 worked example (C++ + Java, runnable) | 0 / 0 | PASS | 0 errors, 0 warnings | No problems by design (DSA-CP §5a) |
| 2 | `what-is-a-program` | ✅ en + hi-Latn, ~1,970 words en, 9 MCQ, 3 worked examples (C++ + Java, runnable), authored dry-run (frames@1, checked against block 5/2), 2 hands-on (C++, Java) | 0 / 0 | PASS | 0 errors, 0 warnings | No problems by design |
| 3 | `hello-world-in-studio` | ✅ en + hi-Latn, ~1,920 words en, 7 MCQ, 4 worked examples, frames@1 dry run (block 8/0), 2 hands-on | 12 / 12 (A 4, B 5, C 2, D 1) | PASS 13/13 (`--mutate`: 0 mutants, references have no mutable operators) | 0 errors, 0 warnings | Trace visuals have 3–4 steps (print problems are short; F2 hard min 3) |
| 4 | `errors-are-friends` | ✅ en + hi-Latn, ~2,030 words en, 7 MCQ, 4 worked examples, frames@1 dry run, 2 hands-on (fix a WA bug) | 10 / 10 (A 3, B 5, C 1, D 1) | PASS 11/11 | 0 errors, 0 warnings | Fix-the-bug: starters compile and carry the bug (gate 7 needs a compiling starter, so no compile-error starters; CE is taught in the lesson and the quiz) |
| 5 | `exact-output-format` | ✅ en + hi-Latn, ~1,450 words en, 6 MCQ, 4 worked examples, frames@1 dry run, 2 hands-on | 10 / 10 (A 3, B 5, C 1, D 1) | PASS 11/11 | 0 errors, 0 warnings | Tabs are written `<TAB>` in prose; tests hold real tabs |

## For the coordinating session (claude/learn-v2)

- `lesson.course` is `"dsa"` as designed (DSA-CP §16 #1, lands in P02b). The validation copy maps it to `cn`
  (or `lang-cpp` when the lesson has `hands_on`) only because today's schema lacks `dsa`.
- The validation copy also drops `translations`, `manifest.languages`, `manifest.text_language` and
  `tracks[].translations` (all v1.1, P02b).
- The `dsa-cp` track in this bundle lists only S0's 2 modules (English base titles, Hinglish in
  `tracks[].translations`). The 60-module list across stage bundles needs one merge.
- `est_minutes` follows DSA-CP §5a: words/100 + examples × 10 + MCQ × 1.5.

## Reviewer notes (S0)

- `hello-world-in-studio`: a few wrong solutions store a number in a C `short` (`roll-call-present`, `exam-hall-ticket`, `price-tag-rupees`). That is undefined behaviour in C; gcc truncates, so they get WA as expected, but the result depends on the compiler.
- `ascii-house-sign` shows the 6-line drawing in its statement as a fenced block, with `hhh` where the digits go. That block is the output format, not an example.
- `register-name-order`: the C++ variable is `reg`, because `register` is a C++ keyword.
- Some stories use real place names (Indore, Bhopal, Kanpur, Jaipur, Prayagraj, Bina Junction, Sinnar). All shops, schools and people are made up.

- `tiffin-share-zero-divide`: on the runner (`--runner` unsafe-none), the C and C++ starters that divide by 0 come back as **WA, not RE**, although locally they die of SIGFPE (`Floating point exception`, exit 136). The runner maps a signal to `runtime_error` (execute.ts `failure`), so the meter wrapper may lose the SIGFPE. Their `expect` is `FAIL` for now. **For the platform:** check how the runner reports SIGFPE. If learners see WA for a division by zero in C++, the lesson's line "C++ stops with Floating point exception" will confuse them in the Studio.

- `date-three-formats` accepts only real calendar dates (29 February only in leap years); its validator checks this.
- `receipt-box` and `ascii-house-sign` show the layout in the statement as a fenced block with placeholders. It is a format diagram, not an example.
- `marks-on-one-line` gives the 3 marks one per line on purpose, so echoing the input does not pass.
- `folder-path-print`: one JS wrong solution relies on `"\P"` meaning `P` (non-strict mode). If the judge ever runs JS in strict mode, it becomes RE instead of WA.

## Pictures needed

None so far.
