# S0 log (content lane C1)

Branch `claude/learn-v2-content-s0s1`. Target: 5 chapters, 32 problems (all L0), 34 MCQ.

## Chapters

| # | Chapter | Lesson | Problems done / target | Validator (copy without `translations`) | Parity | Notes |
|---|---|---|---|---|---|---|
| 1 | `how-to-learn-coding` | ✅ en + hi-Latn, ~2,100 words en, 5 MCQ, 1 worked example (C++ + Java, runnable) | 0 / 0 | PASS | 0 errors, 0 warnings | No problems by design (DSA-CP §5a) |
| 2 | `what-is-a-program` | ✅ en + hi-Latn, ~1,970 words en, 9 MCQ, 3 worked examples (C++ + Java, runnable), authored dry-run (frames@1, checked against block 5/2), 2 hands-on (C++, Java) | 0 / 0 | PASS | 0 errors, 0 warnings | No problems by design |
| 3 | `hello-world-in-studio` | ✅ en + hi-Latn, ~1,920 words en, 7 MCQ, 4 worked examples, frames@1 dry run (block 8/0), 2 hands-on | 12 / 12 (A 4, B 5, C 2, D 1) | PASS 13/13 (`--mutate`: 0 mutants, references have no mutable operators) | 0 errors, 0 warnings | Trace visuals have 3–4 steps (print problems are short; F2 hard min 3) |
| 4 | `errors-are-friends` | ⬜ | 0 / 10 | | | |
| 5 | `exact-output-format` | ⬜ | 0 / 10 | | | |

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

## Pictures needed

None so far.
