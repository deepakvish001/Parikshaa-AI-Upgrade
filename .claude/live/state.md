# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/sub-12`, on top of `80d2a4966dcb1481b20ba91fe33b77bba89b0721`
- Session: `13023ddb-fbe9-59da-874b-180652de7092`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-LANGUAGES.md (its last part, "The subject tracks", too) and docs/content/COMPACT-PROBLEM.md and follow them exactly: fast, all writers at once. Your branch: claude/sub-12 (push only there). content/incoming is ignored by git: commit content/launch only. The coordinator is the session that created you.
Your chapters (Maths track, 24 problems, all five languages): maths-probability-first-steps, maths-expectation-markov.

## Claude's latest messages (newest last)

One API test failed before the timeout, so I'm checking whether my content caused it.

---

That test fails the same way with my 24 problems taken out, so my content didn't cause it. The repo asks for the full check, so I'm running it to the end in the background.

---

Both chapters are pushed. I'm waiting for the full check to finish before I report to the coordinator.

---

All 24 Maths problems are written, validated and pushed to `claude/sub-12`: 12 for probability and 12 for expectation and Markov chains. The duplicate check found none, and the full `npm run check` passed. I reported to the coordinator and opened no pull request, as the brief says.

One test in `learn-stage-tests` failed when I ran that file on its own, both with and without my new folders, but passed in the full run. My content didn't cause it, but it may be worth a look.

What I trust least, from the writers' reports (I didn't review the problems myself):
- **Unreviewed text:** the difficulty ratings are the writers' estimates, and nobody has reviewed the Hinglish.
- **Lost wagon problem (expectation n7):** it assumes no divisor it needs is ever 0 mod 998244353. This isn't proved, and the statement doesn't say so.
- **Film take problem (expectation n12):** its tests for rare-success cases rely on a floating-point checker.
- **Wrong solutions:** some in expectation 5–8 already fail a sample, which the guidelines prefer to avoid.
- **Speed margin:** a few C references take more than 25% of the time limit, the slowest about 370 ms of 1 s.

---

