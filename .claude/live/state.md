# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/sub-21`, on top of `8ce0954ca871b92f58a930b15ed4c2f25ccd8bcf`
- Session: `1d72dabf-a8de-5d3c-a1e5-69b1093a5b2a`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-LANGUAGES.md (its last part, "The subject tracks", too) and follow it exactly: fast, all writers at once, about 30 minutes in all. Your branch: claude/sub-21 (push only there). content/incoming is ignored by git: commit content/launch only. The coordinator is the session that created you.
Your chapters (pandas track, 20 problems): pd-series-frames-basics, pd-select-filter-sort.

## Claude's latest messages (newest last)

The select, filter and sort problems n6–n10 are in: the writer reports 5/5 PASS. I'm waiting on the other three before the duplicate check and commit.

---

The filter and sort chapter (10 problems) is committed and pushed. The two writers for the basics chapter are still working.

---

The basics writer for n1–n5 reports 5/5 PASS. I'm waiting on n6–n10, then I'll run the duplicate check and commit the chapter.

---

All 20 pandas problems are written and pushed to `claude/sub-21`: 10 in `pd-series-frames-basics` and 10 in `pd-select-filter-sort`. The writers report every item PASS, the duplicate check found 0, and I opened no PR, as the brief says. I sent the coordinator the counts.

What to trust least:
- **Wording:** the English and Hinglish text had no second read.
- **Library use:** the judge only compares output, so it can't force `query`, `isin` or even pandas itself. Some problems can be solved in plain Python.
- **Editorial length:** the validator warns that the basics n1–n5 editorials are about 700–800 words per language.
- **Speed:** the slowest problem a writer measured was basics n9, at 2.5 s of a 6 s limit on this machine.

---

