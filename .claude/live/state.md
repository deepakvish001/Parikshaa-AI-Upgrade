# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/lang-13`, on top of `d6d92b3a666cf80222fc164e05944817b72bcf65`
- Session: `b86265d6-c577-5f95-82ef-d2ac736a81b8`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-LANGUAGES.md and follow it exactly: fast, all writers at once, about 30 minutes in all. Your branch: claude/lang-13 (push only there). content/incoming is ignored by git: commit content/launch only. The coordinator is the session that created you.
Your chapters (Java track, 26 problems): java-strings, java-wrappers-and-types, java-classes-basics.

## Claude's latest messages (newest last)

`java-classes-basics` is complete (10 of 10 pass), so I'm committing and pushing it now.

---

Waiting on two writers: `java-strings` 6–10 and `java-wrappers-and-types`.

---

Committed and pushed `java-wrappers-and-types` (6 problems). Only `java-strings` 6–10 is still running.

---

All 26 Java problems are written, pass validation and are pushed to `claude/lang-13`. That is 10 in `java-strings`, 6 in `java-wrappers-and-types` and 10 in `java-classes-basics`. The duplicate check found none, I opened no pull request, and I sent the coordinator the short report.

What I trust least:
- **Features not forced:** the judge only compares output, so a solution can skip `this(...)`, private fields or an object array and still pass.
- **Editorials:** nobody has proofread them, and some raised word-count warnings.
- **Spaces in tests:** `java-strings` problem 6 writes spaces as `_` in its input. Problem 1 depends on leading and trailing spaces surviving upload, so anything that trims input would change what it tests.
- **Integer cache:** in the two-innings scorecard problem, the `==` wrong solution fails only because Java caches `Integer` values from -128 to 127 by default. The correct `equals` answer doesn't depend on that.

I also didn't run the dry-run builder. The language brief says these problems have no `dry` part.

---

