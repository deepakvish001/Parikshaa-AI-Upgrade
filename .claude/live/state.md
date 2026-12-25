# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/sub-17`, on top of `63ef0b67a1682953fe1b8f087df118507823325d`
- Session: `785c5488-d553-5b92-8021-218af1e41448`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-LANGUAGES.md (its last part, "The subject tracks", too) and follow it exactly: fast, all writers at once, about 30 minutes in all. Your branch: claude/sub-17 (push only there). content/incoming is ignored by git: commit content/launch only. The coordinator is the session that created you.
Your chapters (Concurrency track, C++, 18 problems): cc-cpp-threads-mutexes, cc-cpp-atomics-futures.

## Claude's latest messages (newest last)

All five are in. Two of their wrong solutions depend on scheduler behaviour, which the brief forbids, so I'll look at those and re-validate the 10 threads problems.

---

All 18 problems are written, pass validation, have no duplicates and are pushed to `claude/sub-17`. Now I'm sending the coordinator its short report.

---

I wrote all 18 C++ concurrency problems (10 on threads and mutexes, 8 on atomics, futures and pools). All pass validation, the duplicate check shows 0, and they're pushed to `claude/sub-17`. I committed only `content/launch` and opened no pull request, and the coordinator has the short report.

- **Timing is what I trust least:** the wrong solutions are made to fail using short timeouts and sleeps (4–300 ms). On a heavily loaded judge one could slip through, or a right solution could fail.
- **Driver type instead of the standard one:** some of threads problems 3 to 5 make the learner use a `CondVar` supplied by the driver rather than `std::condition_variable`, so false wake-ups can be forced. You may want to check that this is acceptable for teaching.
- **Memory limit:** threaded C++ problems need `memory: 1024` in their settings, or they can crash at random. These 18 have it, and other concurrency chapters will likely need it too.
- **Fixes after the writers finished:** I replaced two wrong solutions that depended on which thread the scheduler woke, and renamed two titles that clashed with Java problems.

---

That notice is the last of the atomics writers finishing, and its 4 problems were already validated and pushed. The working tree is clean and matches `claude/sub-17`, so nothing changes from my summary above.

---

