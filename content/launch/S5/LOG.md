# Lane C5 log: stage S5

## Status (top; updated whenever the lane stops)

Started 30 Nov 2026, 01:21 UTC.

- Chapters done: 0 of 23 (chapter 1 being written)
- Problems done: 0 of 306
- Validator: lesson `recursion-tree-and-leap-of-faith` PASS
- Being written now: chapter 1, `recursion-tree-and-leap-of-faith` (14 problems)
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
| 1 | recursion-tree-and-leap-of-faith | written, PASS | 0 / 14 | lesson PASS (16 code blocks, 2 hands-on, 10 quiz) | in progress |

## Pictures needed

None so far (dry runs and text cover S5 chapter 1).

## Owner review

- The lesson's Java hands-on (`java-fast-power`) reads input with `Scanner` (one line, three numbers); problems use the
  `In` class.
