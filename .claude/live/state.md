# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/web-ts-a`, on top of `5e18725afd19e536c5c3570e5b71c351e9786bb0`
- Session: `ea9fbf11-5742-5163-8ab2-dd9cc0759274`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

You write one lane of our own Web Problems for Parikshaa: TypeScript, lane web-ts-a, branch claude/web-ts-a (create it from the checked-out branch claude/web-lane-studio; push only there; no pull request). Your chapters, all in content/launch/W4: web-first-types, web-shapes-of-data, web-typed-modules-and-classes, as many problems as their cards say (`node scripts/content-compact.mjs card <chapter>` prints a card; a problem that exists already counts).

Read first, whole: docs/content/SESSION-BRIEF-WEB.md, docs/content/WEB-PROBLEM.md (TypeScript and React parts too), docs/learn/WEB-STUDIO.md on part two. Follow the brief exactly: every `cover` point gets a problem or a clear place inside one, levels as the card says, validator PASS, English and simple Hinglish, each page looked at in the browser at 1280 and 375 px, and the shown checks run through Studio's own run.ts as well as the judge. A type lesson must be judged so that a learner who writes `any` or silences the compiler fails. The first problem must be solvable by someone who knows JavaScript and has never seen a type. Timed checks need at least 1.5 s of room (the server is slow: 0.8 s a check). Slugs are unique over all W folders and never tell the trick; check them against the other claude/web-* branches. Premium quality, in sequence, nothing small missed. Never open or recall another site's challenges. Never use an API key from the environment.

Work with subagents as the brief says, about an hour. Push after each chapter. At the end send me one message as the brief says, after the last validation has finished.

## Claude's latest messages (newest last)

Strong work. One gap, though: the stadium problem says "write `name` and `gate` only once", but nothing checks it. I'll add a check, plus a wrong solution that it catches.

---

"Shapes of data" is pushed: 2 problems at L0, 4 at L1 and 1 at L2, all passing. The last chapter, "Modules and classes" with 3 problems, is still being written.

---

All 18 pass and no slug clashes with the other lanes. I'll push the last chapter, stop my preview server and report.

---

All 18 TypeScript problems in lane `web-ts-a` are written, pass the validator and are pushed to `claude/web-ts-a`. There is no pull request, as you asked.

| Chapter | Problems | Levels |
|---|---|---|
| First types | 8 | 5 at L0, 3 at L1 |
| Shapes of data | 7 | 2 at L0, 4 at L1, 1 at L2 |
| Modules and classes | 3 | 2 at L2, 1 at L3 |

- **Coverage:** every point on the three cards has a place, and the counts and levels match the cards.
- **Checks:** all checks, shown and hidden, also pass through Studio's own `run.ts`. Each problem accepts a second right solution written another way.
- **Pages:** the starter and the finished page of each problem were looked at at 1280 and 375 px.
- **Types:** a learner who writes `any`, uses `as` or silences the compiler fails. A read-only file, `promise.ts`, gives the reason in plain words, and a hidden check reads the learner's source.
- **Slugs:** none clash with the other `claude/web-*` branches.

These are the parts I trust least:
- **`web-scrap-paper-scale`** refuses a correct `let sum: number = 0`, because its statement says to write no type there.
- **`web-water-tanker-round`** opens with 16 errors. Ten are the same message and go away with one fix.
- **`web-old-rent-register`** has a starter that throws an error if the learner picks First floor. This is deliberate, and the editorial explains it.
- **`web-rangoli-draft-board`** has dots 37 px wide on a 320 px screen, under our 44 px rule.

One writer also found a possible Studio bug, which I did not re-test: in Run, typing `-3` into a `type="number"` field loses the value, while the judge keeps it.

---

