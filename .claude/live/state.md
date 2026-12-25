# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/lang-5`, on top of `64e9ad3a55f5967e38e23f5fc43694ff62b18453`
- Session: `ff6e2df2-1ff7-5132-a560-918229c37548`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-LANGUAGES.md and follow it exactly: fast, all writers at once, about 30 minutes in all. Your branch: claude/lang-5 (push only there). content/incoming is ignored by git: commit content/launch only. The coordinator is the session that created you.
Your chapters (C track, 20 problems): c-function-pointers-void, c-preprocessor-bits-interview.

## Claude's latest messages (newest last)

The first writer is done: preprocessor problems 1–5 all pass validation. I'll commit that chapter when problems 6–10 are in.

---

Two of the four writers are done, and all 10 of their problems pass. I'm waiting for the other two before committing.

---

The function-pointers chapter (10 problems) is committed and pushed. I'm still waiting on preprocessor problems 6–10.

---

All 20 C problems are written, pass validation and are pushed to `claude/lang-5`, 10 in each chapter:
- `c-function-pointers-void`
- `c-preprocessor-bits-interview`

The duplicate check found no repeated slugs or titles. I committed `content/launch` only, opened no pull request, and sent the coordinating session the counts and caveats.

What I trust least:
- **Time limits:** they were measured only on this machine. One C reference took 331 ms of its 1000 ms limit, over the validator's 25% warning line.
- **Technique not enforced:** the judge only compares output, so some problems can be solved without the intended technique. For example, in the "work out the output" problems, the shown C code can simply be pasted in.
- **A few wrong solutions:** they depend on how gcc cuts a `long long` down to `int`. The C standard leaves that to the compiler, though it isn't undefined behaviour.

---

