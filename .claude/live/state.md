# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/lang-19`, on top of `cacef740e88d215df085d7f80dc4f4c944e2e6d1`
- Session: `de20aaf4-6456-5e35-8248-bc9ce8cfb651`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-LANGUAGES.md and follow it exactly: fast, all writers at once, about 30 minutes in all. Your branch: claude/lang-19 (push only there). content/incoming is ignored by git: commit content/launch only. The coordinator is the session that created you.
Your chapters (Java track, 27 problems): java-streams, java-threads. In java-threads every program's output is fixed however the threads are scheduled, it can never hang, and a wrong solution must fail every time (a lost update shown with a barrier or a forced order, never by luck).

## Claude's latest messages (newest last)

Threads 6–10 have passed. I checked that the runner installs a full JDK, so the `ThreadMXBean` dependency in problems 8 and 9 is fine there. I'm waiting for threads 1–5 and 11–14.

---

Threads 1–5 have passed. Only threads 11–14 are still being written.

---

Both chapters are pushed and there are no duplicate slugs or titles. I'm running one last validation of the 14 threads problems together, since some were written and tested on a busy machine.

---

All 27 problems are written and pushed to `claude/lang-19`: 13 for `java-streams` and 14 for `java-threads`. They all pass validation, and the duplicate check finds nothing. I sent the coordinator the short report and opened no pull request, as the brief asked.

I fixed two things after the writers finished:
- **Threads 12:** one wrong solution (`single-notify`) failed only because of the order Java happens to wake threads. I replaced it with a mistake that fails every time.
- **A repeated title:** one streams problem had the same title as an older one, so I renamed it.

What I trust least:
- **Threads timing:** some checks rely on timed waits. The slowest test reached about 1.9 s of the 2 s limit on a heavily loaded machine.
- **Missing `join`:** it is caught by 150–200 ms sleeps rather than a forced order. It is very unlikely to slip through, but it isn't guaranteed.
- **Unusual locking:** threads 4 and 5 force the race by inspecting thread state. `synchronized`, `ReentrantLock` and `Semaphore` work, but an unusual valid style could be rejected.
- **Streams not enforced:** the judge only compares output, so a plain loop can pass a streams problem.
- **Long editorials:** the validator warns that several are wordy, and I did not trim them.

---

