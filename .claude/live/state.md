# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/sub-16`, on top of `abb40d174281f2b0fe54671873cd15026abe2c60`
- Session: `2411db3a-210a-5868-8285-663baff463cf`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-LANGUAGES.md (its last part, "The subject tracks", too) and follow it exactly: fast, all writers at once, about 30 minutes in all. Your branch: claude/sub-16 (push only there). content/incoming is ignored by git: commit content/launch only. The coordinator is the session that created you.
Your chapters (Concurrency track, Java, 24 problems): cc-java-locks-and-signals, cc-java-classics. The 14 problems of content/launch/JAVA/java-threads are done already: read their titles and repeat none.

## Claude's latest messages (newest last)

All 24 problems are written, and the 12 lock problems are committed and pushed. A final validation of all 24 is now running in the background. When it finishes, I'll commit the classics chapter, run the duplicate check and message the coordinator.

---

The untracked files are the classics chapter. Each problem passed its writer's validation, so I'll commit and push it now; the combined rerun is still going, and I'll commit any fix it calls for separately.

---

Both chapters, 24 problems, are now committed and pushed to `claude/sub-16`, with no pull request, as the brief asks. The combined validation rerun is still going; after it I'll run the duplicate check and message the coordinator.

---

All 24 Java concurrency problems are done: 12 in locks and signals and 12 in the classic problems. A final validation run passed all of them, the duplicate check exited cleanly, and everything is pushed to `claude/sub-16` with no pull request, as the brief asks. The coordinator has the report.

What I trust least:
- **Loaded judge:** several drivers force a bad order by reading thread states with short timeouts. On a very overloaded machine a wrong solution could slip through, for example in classics n10 (25 ms check) or n7 (150 ms join).
- **Wake order:** locks n3 (largest payout first) and classics n4 (writer yields to waiting readers) partly depend on which thread the JVM wakes first. A solution that leaves that rule out could sometimes pass.
- **Missing `volatile`:** locks n11 cannot detect it.

---

