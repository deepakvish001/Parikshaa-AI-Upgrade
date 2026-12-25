# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/lang-11`, on top of `0e8912e34b1570a83c46978fcd88de969d12e9cf`
- Session: `21edc33a-7c25-59dc-be7c-ec8ccfafaa8b`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-LANGUAGES.md and follow it exactly: fast, all writers at once, about 30 minutes in all. Your branch: claude/lang-11 (push only there). content/incoming is ignored by git: commit content/launch only. The coordinator is the session that created you.
Your chapters (C++ track, 20 problems): cpp-adapters-and-comparators, cpp-modern-features.

## Claude's latest messages (newest last)

The modern C++ chapter (10 problems) is committed and pushed to `claude/lang-11`. The two adapters and comparators writers are still running.

---

Adapters problems 6–10 are done, and their writer reports all five pass. Waiting on problems 1–5 before I commit that chapter.

---

All four writers are done. Some references timed out once while the machine was busy, so I'm revalidating the adapters chapter now that it's idle, then checking for duplicates.

---

I wrote all 20 C++ problems (10 for `cpp-adapters-and-comparators`, 10 for `cpp-modern-features`) and pushed them to `claude/lang-11`. All passed validation, and the duplicate check found none. I committed only `content/launch` and opened no pull request. I also sent the coordinator a short summary.

What I trust least:
- **Features the judge can't force:** it only compares output, so a learner can skip structured bindings, `tie` or if-with-initialiser and still pass. The same goes for the named tool in some of the modern problems (n 7–9).
- **One wrong solution:** in the post office problem, the "no tie rule" version fails because of how GCC's standard library orders a heap, not because of anything the C++ standard fixes.
- **Timing:** a few references timed out while the machine was busy. The adapters chapter passed again with the machine idle; I didn't rerun the modern chapter.
- **Language:** nobody has proofread the Hinglish.

---

