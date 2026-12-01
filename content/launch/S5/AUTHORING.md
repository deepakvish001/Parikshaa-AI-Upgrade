# S5 problem authoring brief (lane C5)

This is the brief every S5 problem follows. It turns `docs/content/curriculum/FACTORY.md` §3–4 into a checklist.
It is lane C2's S2 brief with the S5 changes in section 0. The gold examples are S2's
`functions-basics/problems/top-of-three-scores/` and `recursion-intro/problems/collatz-steps/` (branch
`claude/learn-v2-content-s2`): copy their shape, file names and JSON layout.

## 0. What is different in S5

- **Levels**: L0 and L1 are `difficulty: "easy"`, L2 is `"medium"`, L3 is `"hard"`. Minimum tests: L0 15, L1 20,
  L2 30, L3 40. `random_small` at least 10 from L1 on. L2/L3 need real `anti` tests: a slow idea (brute, no memo,
  exponential tree) must get TLE on them, and every trap in the wrong solutions must be hit.
- **Editorial length** (English): L0 1,000 (`target_words: 1000`), L1 2,500, L2 3,500, L3 5,000, all
  `form: "standard"`. The Hinglish file mirrors it (it comes out a little longer). Depth, not filler: more worked
  cases, the recursion tree drawn in a `text` block, the stack frames listed step by step, wrong turns, proofs.
- **Recursion**: say the depth in the constraints. C++ on our runner and most judges outside Codeforces has an 8 MB
  stack (about 10^5 small frames). Java gets `-Xss64m` on our runner, but on other judges the default is small
  (about 10^4 frames), so a reference that recurses deeper than 10^4 runs its work in
  `new Thread(null, () -> { ... }, "main", 1 << 27)` + `start()` + `join()`, and the editorial explains that line.
  Python references call `sys.setrecursionlimit` and, deeper than about 5·10^4, use `threading.stack_size` and
  a thread, or are iterative. C and JavaScript references may be iterative when the depth is large (say so in a
  comment). Never rely on a deeper stack than 10^5 frames in C/C++.
- **Starters**: the skeleton only, with the function signature(s) the statement names as stubs
  (`// TODO: your code here`, returning a dummy value) and a `main` that reads nothing (`// read the input, solve,
  print`). Java keeps the `In` class at the bottom. Every starter must compile and must fail the samples.
- **Dry runs**: for recursion, `watch` the arguments and the return value of the frame, and put markers on the
  base case line and on the combine line, so the frames show the calls going down and the results coming back up.
  Captions name the frame, e.g. `f({n}) returns {res}`.
- **Self-checks**: the tools live in the lane's scratchpad (paths below). Paths in section 3 are the S5 ones.

## 1. Files in one problem folder

```
<chapter>/problems/<slug>/
  item.json                      # dsa-problem@1, text_language "en", translations["hi-Latn"]
  statement.md, statement.hg.md  # statement in simple English and in Hinglish
  editorial.md, editorial.hg.md  # editorial in both languages
  gen.py                         # generator: reads one line of args on stdin, prints one test (seeded)
  validator.py                   # input validator: exit 0 if valid, exit 1 + message on stderr
  starters/starter.{py,cpp,java,c,js}
  solutions/reference.{py,cpp,java,c,js}, solutions/brute.py, solutions/wrong-*.{py,cpp,java}
```

## 2. Rules

- **Original**: our own story (Indian everyday life: school, hostel, mess, cricket, bus, shop, festival), our own names
  and numbers. Never copy or closely paraphrase any problem site, book or course. No links to them.
- **Level**: L0 is `difficulty: "easy"`; L1 is also `easy`. L1 is a real CF-800 style problem (two ideas, or a trap).
- **Input size**: every test input and output under 900 KB (the runner caps at 1 MiB). With 3 numbers per line,
  `t ≤ 2·10^4`; with one number per line, `t ≤ 5·10^4`; arrays `n ≤ 10^5` of small numbers at most.
- **Starter** (see section 0 for S5): Java starters and references use the `In` class at the bottom of the file (copy it from the gold example;
  never `Scanner`). C++ uses `ios::sync_with_stdio(false); cin.tie(nullptr);`. Use `long long` / `long` where a value can
  pass 2^31 − 1. Every starter must compile and must FAIL the tests (it returns a dummy value).
- **References**: Python, C++, Java, C, JavaScript; all pass every test. The Python reference makes the expected outputs.
  Same function names across languages (camelCase in C++/Java/JS, snake_case in Python/C). In C++ never name your own
  functions `gcd`, `lcm`, `max`, `min`, `abs`, `pow`, `swap`, `count`, `reverse`, `find`, `distance`, `size` or `next`:
  with `using namespace std` the call can pick the `std::` one (`lcm(1000000000, 999999999)` with int arguments picks
  `std::lcm<int>` and overflows). Use `gcdOf`, `lcmOf`, `maxOfTwo`, `absDiff`, `power`, `reverseNumber` and so on.
- **Brute**: `solutions/brute.py`, the simplest correct idea (it runs only on samples, minimal, edge, random_small,
  output_edge).
- **Wrong solutions**: at least 2 (the gold has 3), in different languages where possible, each a mistake a learner
  really makes (strict `>` on ties, answer started at 0, int overflow, off-by-one, `%` on negatives, forgot a case).
  `expect` is `WA` (or `TLE`/`RE` if that is truly what happens; a C++ wrong solution whose bug is undefined
  behaviour, such as `% 0` or reading out of bounds, gets `FAIL`, because the runner may report WA, RE or TLE); `why` says the mistake in one sentence. Each must
  fail at least one test, and the tests must be designed so they do.
- **Tests** (group names are fixed by the schema): `samples` (2, `hidden: false`, each with an `explanation`),
  `minimal` (≥ 2), `boundary` (≥ 2), `edge` (≥ 5), `random_small` (≥ 5 for L0, ≥ 10 for L1), `random_large` (≥ 3),
  `anti` (≥ 1, aimed at the wrong solutions or the slow idea), `output_edge` (≥ 1). Total ≥ 15 for L0, ≥ 20 for L1.
  FACTORY's basic/edge/corner/hard/long map to minimal + random_small / edge / boundary + output_edge / anti /
  random_large. Literal tests have `note`; generated ones use `gen` + `args`.
- **Statement** (`statement.md`): short sentences, everyday words, one idea per sentence. Bold the question. Say the
  function(s) to write. Say what happens on ties, empty or zero cases. Numbers as digits.
- **Hinglish** (`*.hg.md` and `translations["hi-Latn"]`): Roman Hindi with technical terms in English, the way a good
  Indian teacher speaks ("Har round ke liye sabse bada score print karo"). No Devanagari. Every number, inline code
  span and fenced code block **identical** to English (fenced code byte-equal: keep code comments in English in both).
  Same count of `##`, `###`, `> **Note:**`, `[[code-tabs]]`, `[[visual:id]]`.
- **Editorial** (L0 1,000–1,500 English words, `editorial_length: {"form": "standard", "target_words": 1000}`;
  L1 2,500 words, `target_words: 2500`): the five `##` headings, exactly, in order:
  English `Problem`, `Understand The Problem`, `Coming Up With The Solution`, `Writing The Solution`,
  `Testing / Reflection`; Hinglish `Samasya`, `Samasya samjho`, `Hal tak pahuncho`, `Code likho`,
  `Jaancho aur seekho`. Inside "Coming Up With The Solution": `### Brute force` and `### Optimal` (same English words
  in the Hinglish file). At least one `> **Note:**`, at least one `**Why this example?**` (Hinglish
  `**Kyun ye example?**`), `[[code-tabs]]` in "Writing The Solution", `[[visual:<id>]]` in "Testing / Reflection", the
  words "time complexity" in English and "Time complexity" in Hinglish. Follow docs/learn/EDITORIAL-STYLE.md: key parts in
  bold, function shape first, questions about the input with one-word answers, 3 examples with "Why this example?",
  hand run from index 0, a wrong turn and its lesson, sanity checks, complexity, observations, common mistakes, edge
  cases tested, interview follow-ups, a bold reflection line. Never write "delve", "seamlessly", "game-changer",
  "it's worth noting", "embark on", "in the realm of", "tapestry", "unlock the power".
- **Dry run** (F2 §3.2): one visual, `kind: "dry-run"`, `data.schema: "parikshaa.visual/trace@1"`, `input:
  {"test": "samples-1"}`, `watch` names that exist in the Python reference, 1–6 `steps` whose ids are the
  `# viz: <id>` trailing comments in the Python reference and the same `// viz: <id>` in the C++ and Java references
  (on the matching lines), captions with `{expr}` (simple Python: names, `+ - * // %`, subscripts, `len`, `min`, `max`,
  `join`), `end` caption, `view` layers (`vars`, `array`, `output`), `frames: {"min": 5, "max": 12, "sample": "spread"}`,
  `code_sync: ["cpp", "java", "python"]`. Choose sample 1 so the hits make 5–12 frames. The Hinglish mirror gives
  `alt`, every step `caption` (same `{expr}` set) and `end.caption`.
- **item.json**: copy the gold layout. `placement`: track `dsa-cp`, the module's English title, the position given in
  your task. `related`: 2–4 slugs from the same chapter list. `tags.topics` ≥ 1. 3 `hints` (a ladder: nudge, idea,
  almost the answer). `approaches`: `brute` and `optimal` (plus `better` only if real). `revision_card`.
  `statement_rules.output_when_empty` is required; add `ties` / `no_answer` / `multiple_answers` when they apply.
  `limits`: c 1000, cpp 1000, java 2000, python 3000, javascript 2000 ms, 256 MB (raise only if needed).

## 3. Self-checks (run all three; all must say OK / 0 errors)

```
T=/tmp/claude-0/-home-user-Parikshaa-AI-Upgrade/bedcd2b3-0580-5c1c-a145-703207a45833/scratchpad/tools
python3 $T/minijudge.py <problem folder>   # tests build, validator, refs pass, wrongs fail, starters fail
python3 $T/parity.py <problem folder>      # English/Hinglish mirror, numbers, code, headings, word counts
python3 $T/vizcheck.py <problem folder>    # viz markers in py/cpp/java and steps agree
```

Do **not** run `scripts/content-validate.mjs` or any npm command: the lane runs the validator one item at a time.
