# S4 authoring brief (lane C4)

Every S4 item follows this brief. It turns `docs/content/curriculum/FACTORY.md` §3–4 and DSA-CP.md §5c–5d into a
checklist, and keeps the working method of the finished lanes C2 (`content/launch/S2/AUTHORING.md`) and C3.
Shape references (read one fully before writing): S3 `hash-sets-and-maps/problems/common-and-unique` (L1, statement
text inline in item.json, editorial via `$file`) and S2 `functions-basics/problems/top-of-three-scores` (file names,
gen/validator style, the Java `In` class).

## 1. Files in one problem folder

```
<chapter>/problems/<slug>/
  item.json                      # dsa-problem@1, text_language "en", translations["hi-Latn"]
  editorial.md, editorial.hg.md  # editorial in both languages
  gen.py                         # generator: reads one line of args on stdin, prints one test (seeded, deterministic)
  validator.py                   # input validator: exit 0 if valid, exit 1 + message on stderr
  starters/starter.{py,cpp,java,c,js}
  solutions/reference.{py,cpp,java,c,js}, solutions/brute.py, solutions/wrong-*.{py,cpp,java}
```

Statement, formats, constraints and rules are inline strings in item.json (Markdown allowed). Long text (editorial)
goes in `.md` files through `{"$file": "editorial.md"}`; the Hinglish mirror points at `editorial.hg.md`.

## 2. Rules

- **Original**: our own story (Indian everyday life: school, hostel, mess, cricket, bus, shop, mela, farm, railway,
  kirana, dabbawala), our own names and numbers. Never copy or closely paraphrase any problem site, book or course
  (Codeforces, LeetCode, AtCoder, CSES, GfG, HackerRank, ...). No links to them. Classic ideas are fine; their text and
  tests are not. Check `existing-slugs.txt` (S0–S3) and the S4 slug list in the task so no slug or story repeats.
- **Level**: L1 `difficulty: "easy"`, `rating` 1000–1200. L2 `"medium"`, `rating` 1200–1500 (S4 cap). L3 `"hard"`,
  `rating` 1500–1700, a ⭐ stretch. `rating` is a multiple of 100.
- **Input size**: every test input and expected output under 900 KB (runner cap 1 MiB). Count bytes: a value up to
  10^9 plus a space is 11 bytes, so 5·10^4 such values are 550 KB. Choose the stated limits so the largest test fits;
  if that is not possible, keep the stated limit and make the largest tests use shorter numbers, and say so in a
  comment at the top of gen.py.
- **Starter (S4)**: only the template: fast I/O and an empty `solve()` (or `main`) with `// TODO`, which compiles and
  prints nothing or a dummy, so it FAILS the samples. Java uses the `In` class (BufferedReader + StringTokenizer, copied
  from the S2 gold), never `Scanner`. C++ uses `ios::sync_with_stdio(false); cin.tie(nullptr);`. Every chapter has at
  least 1 **blank-file** problem (the task says which): its starters hold only an empty `main` (Java: `public class
  Main` with an empty `main`, no `In`), a comment `// Read the input, solve, print.`; it must still compile.
- **References**: Python, C++, Java, C, JavaScript; all pass every test; the Python one makes the expected outputs and
  must stay under half its time limit on the largest test. Use 64-bit (`long long` / `long`) wherever a value can pass
  2^31 − 1, and add a test that breaks `int`. In C++ never name your own functions `gcd`, `lcm`, `max`, `min`, `abs`,
  `pow`, `swap`, `count`, `reverse`, `find`, `distance`, `size`, `next`, `prev`, `data`, `begin`, `end`.
  Java: `public class Main`, no `package`; JavaScript: read all of stdin with `require("fs").readFileSync(0, "utf8")`.
- **Brute** (`solutions/brute.py`, role `brute`): the simplest correct idea. The validator runs it only on samples,
  minimal, edge, random_small, output_edge (5 s), so keep those groups small enough for it.
- **Wrong solutions**: at least 2 (3 is better), in different languages, each a mistake a learner really makes
  (off-by-one in `pre[r] - pre[l-1]`, 32-bit overflow, answer started at 0 with negatives, strict vs non-strict, a
  forgotten case). `expect` is `WA`, `TLE` or `RE`: the runner reports a death by signal (a C++ segmentation fault,
  SIGFPE, an abort) as `RE`, so a wrong that crashes on every failing test expects `RE`. Use `FAIL` for C++
  undefined behaviour (out-of-bounds, `% 0`) whose verdict can change from test to test (a crash on one, garbage
  output on another). `why` says the mistake in one sentence. Each must fail,
  and the tests must be designed so they do.
- **L2 and L3: the slow idea must TLE.** Add a wrong solution that is the brute force written in **C++ or Java**
  (`expect: "TLE"`), and make the `random_large` (and `anti`) tests big enough that it runs at least 3× over the time
  limit on this machine (check it with the mini-judge). If the 900 KB cap makes a C++ TLE impossible, use Java, and
  only if that also fails use Python, and say so in your report.
- **Tests** (group names fixed by the schema; FACTORY's basic/edge/corner/hard/long map to minimal + random_small /
  edge / boundary + output_edge / anti / random_large): `samples` (2–3, `hidden: false`, each with an `explanation`),
  `minimal` (≥ 2), `boundary` (≥ 2), `edge` (≥ 5), `random_small` (≥ 10), `random_large` (≥ 3), `anti` (≥ 1, aimed at a
  wrong solution or the slow idea), `output_edge` (≥ 1). Totals: L1 ≥ 20 (aim 25–30), L2 ≥ 30 (aim 32–36), L3 ≥ 40.
  Literal tests have `note`; generated ones use `gen` + `args`. A group whose tests the brute cannot finish in 5 s gets
  `"brute": false`.
- **Statement**: short sentences, everyday words, one idea per sentence. Bold the question. Say what happens on ties,
  empty or zero cases. Numbers as digits. `constraints_structured` for every input variable (fields only `name`, `type`, `min`, `max`, `note`; a string's length goes in `note`). `statement_rules`:
  `output_when_empty` always; `ties`, `no_answer`, `multiple_answers` when they apply.
- **Hinglish** (`translations["hi-Latn"]` and `*.hg.md`): Roman Hindi with technical terms in English, the way a good
  Indian teacher speaks ("Har query ke liye range ka jod print karo"). No Devanagari. Every number, inline code span and
  fenced code block **identical** to English (fenced code byte-equal: code comments stay English in both). Same count
  of `##`, `###`, `> **Note:**`, `[[code-tabs]]`, `[[visual:id]]`. Mirror every text key: title, statement,
  input_format, output_format, constraints, statement_rules.*, hints[], approaches[]{name, summary}, editorial,
  test_plan[]{group, tests[]{explanation}} for the samples, visuals[]{id, alt, data.steps.*.caption, data.end.caption,
  data.view[]{id, label}}, revision_card.{front, back}.
- **Editorial** (`editorial_length: {"form": "standard", "target_words": N}`: L1 2500, L2 3500, L3 5000; English word
  count must reach the target, Hinglish about the same): the five `##` headings exactly, in order: English `Problem`,
  `Understand The Problem`, `Coming Up With The Solution`, `Writing The Solution`, `Testing / Reflection`; Hinglish
  `Samasya`, `Samasya samjho`, `Hal tak pahuncho`, `Code likho`, `Jaancho aur seekho`. Inside the third: `### Brute
  force` and `### Optimal` (same English words in the Hinglish file; `### Better` only if real). At least one `> **Note:**`,
  at least one `**Why this example?**` (Hinglish `**Kyun ye example?**`), `[[code-tabs]]` in "Writing The Solution",
  `[[visual:<id>]]` in "Testing / Reflection", the words "time complexity" (English) and "Time complexity" (Hinglish).
  Follow docs/learn/EDITORIAL-STYLE.md: key parts in bold, the I/O shape first, questions about the input with short
  answers, 3 examples with "Why this example?", a hand run from index 0, a wrong turn and its lesson, the brute force
  and why it is too slow (with the operation count at the limits), the optimal idea, sanity checks, complexity,
  observations, common mistakes, edge cases tested, interview follow-ups, a bold reflection line. Walkthrough code in
  the text is C++ and Java (fenced, both, same program); Python only inside `[[code-tabs]]`. Depth, not filler. Never
  write "delve", "seamlessly", "game-changer", "it's worth noting", "embark on", "in the realm of", "tapestry",
  "unlock the power", "in today's fast-paced", "as an AI".
- **Dry run** (F2 §3.2): one visual, `kind: "dry-run"`, `data.schema: "parikshaa.visual/trace@1"`, `input:
  {"test": "samples-1"}`, `watch` (1–12 names that exist in the Python reference), 1–6 `steps` whose ids are the
  `# viz: <id>` trailing comments in the Python reference and the same `// viz: <id>` in the C++ and Java references
  (on the matching lines), captions with `{expr}` (names, int constants, `+ - * // %`, subscripts, `len min max abs sum
  join`, `$out`), an `end` caption (use `$out`, not a local list), `view` layers (`vars`, `array`, `output`, ...; ≤ 8;
  names used must be watched), `frames: {"min": 5, "max": 12, "sample": "spread"}`, `code_sync: ["cpp", "java",
  "python"]`. Choose sample 1 so the marked lines are hit 5–12 times. The Hinglish mirror gives `alt`, every step
  `caption` (same `{expr}` set) and `end.caption`, and view labels.
- **item.json**: `placement`: track `dsa-cp`, the module's English title and the position given in the task.
  `related`: 2–4 slugs from the same chapter. `tags.topics` ≥ 1, `tags.patterns`. 3 `hints` (a ladder: nudge, idea,
  almost the answer). `approaches`: `brute` and `optimal` (plus `better` only if real), each with time, space, summary.
  `revision_card`. `checker: {"kind": "exact"}`. `limits`: c 1000, cpp 1000, java 2000, python 3000, javascript 2000 ms,
  256 MB (raise only with a reason). `authoring`: author "Parikshaa content team", generated_with "ai+human",
  originality one sentence, review state "self-checked". `languages`: all 5.

## 3. Self-checks (run all three; all must say OK / 0 errors)

```
T=<scratchpad>/tools
python3 $T/minijudge.py <problem folder>   # tests build, sizes, validator, refs pass, brute, wrongs fail, starters fail
python3 $T/parity.py <problem folder>      # English/Hinglish mirror, numbers, code, headings, word counts
python3 $T/vizcheck.py <problem folder> --frames   # viz markers in py/cpp/java = steps; runs the trace, fills captions
```

Do **not** run `scripts/content-validate.mjs` or any npm command: the lane runs the real validator one chapter at a
time. Do not commit or push; the lane does that once per chapter.
