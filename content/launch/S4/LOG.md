# Lane C4 log: stage S4

## Status (top; updated whenever the lane stops)

Started 30 Nov 2026, 01:21 UTC.

- Chapters done: 0 of 29 (in progress: prefix-sums)
- Problems done: 0 of 446
- Validator: not run yet
- Notes for the owner and the coordinating session: see the sections below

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
| 1 | prefix-sums | writing | 0 / 16 | — | in progress |

## Pictures needed

None so far (S4 uses text and dry runs).

## For the reviewer

(added per chapter)
