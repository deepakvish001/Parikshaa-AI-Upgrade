# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/mock-3`, on top of `cf010a162287a476a1273c48f4e1d5876b690fb1`
- Session: `4bd6bfbd-bd00-53a3-b2cd-fac195827320`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-MOCKS.md and follow it exactly: fast, all writers at once, about 30 minutes in all. Your branch: claude/mock-3 (push only there). The coordinator is the session that created you.
Your companies (8 problems): mocks-microsoft.

## Claude's latest messages (newest last)

I started three writers for the 8 mock problems (slots 1–3, 4–6 and 7–8). Nothing is committed yet. When they report, I'll run the slot and duplicate checks, then commit, push to `claude/mock-3` and message the coordinator.

---

Slots 7 and 8 are reported as passing; I'm waiting for the writers for slots 1–3 and 4–6 before the final checks and commit.

---

Slots 1–3 and 7–8 are reported as passing; I'm waiting on the writer for slots 4–6 before the final checks and commit.

---

I added all 8 Microsoft-style mock problems, pushed them to `claude/mock-3` (commit `cf010a162`) and told the coordinator. Each writer reported its problems passing validation; I didn't rerun it.

The duplicate check found one duplicate title, not among these: "Film set ka call board", used once in CONCURRENCY and once in JAVA.

What I trust least:
- **Problem 6:** the Python reference takes 3.1 s of its 6 s limit, so it could time out on a busy machine. The idea is also close to the well-known "remove the fewest intervals" greedy.
- **Problems 2 and 8:** they may play harder than their ratings.
- **Wording:** the Hinglish and editorials haven't been proofread, and the REDO rule in problem 7 may need clearer wording.

---

