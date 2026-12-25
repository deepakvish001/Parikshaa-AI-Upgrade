# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/lang-12`, on top of `ba1233f73fca084820134c4b93277dc30932128f`
- Session: `899db496-fdcb-5db5-bedc-60ea15834543`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-LANGUAGES.md and follow it exactly: fast, all writers at once, about 30 minutes in all. Your branch: claude/lang-12 (push only there). content/incoming is ignored by git: commit content/launch only. The coordinator is the session that created you.
Your chapter (C++ track, 18 problems): cpp-algorithms-and-lambdas.

## Claude's latest messages (newest last)

The first writer is done: problems 1–5 pass. Its one caveat is that problem 2 relies on this compiler's `std::sort` reordering ties in order to fail that wrong solution. I'm waiting on the other three writers.

---

Problems 11–14 pass validation too, so 9 of the 18 are done. I'm waiting on 6–10 and 15–18.

---

Problems 6–10 pass as well, so 14 of the 18 are done. I'm only waiting on 15–18.

---

All 18 problems of `cpp-algorithms-and-lambdas` are written, validated and pushed to `claude/lang-12` (commit `ba1233f73`): 1 at L0, 6 at L1, 8 at L2 and 3 at L3. The duplicate check found none. I committed only `content/launch`, opened no pull request (the brief said not to), and sent the coordinator the counts and the weak spots.

The weak spots, as the writers reported them:
- **Problem 2:** the plain `std::sort` wrong solution fails only because of how this compiler's library orders ties, which the C++ standard doesn't guarantee.
- **Named calls:** the judge compares output only, so it can't force a particular library function. For example, `std::sort` would pass problem 13.
- **Timing:** the slow solutions meant to time out in problems 8 and 16 could behave differently on another judge. Problem 16's could show a runtime error instead.
- **Problem 14:** both lists must now be non-empty, because empty input lines failed the validator.
- **Text:** nobody has proofread the Hinglish or editorial prose.

---

