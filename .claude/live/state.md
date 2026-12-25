# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/mock-15`, on top of `15ba92b4deabaa12e418a5f1bd640c8b7e967c96`
- Session: `e1de5515-fa64-51f6-83a6-6b29509380d3`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-MOCKS.md and follow it exactly: fast, all writers at once, about 30 minutes in all. Your branch: claude/mock-15 (push only there). The coordinator is the session that created you.
Your companies (7 problems): mocks-zoho.

## Claude's latest messages (newest last)

I've started two writers in parallel, one for problems 1–4 and one for problems 5–7. When they finish, I'll check the slots, commit, push to `claude/mock-15` and report to the coordinator.

---

Problems 5–7 are built and validated (all PASS). I'm waiting for the writer of problems 1–4 before I commit.

---

All 7 `mocks-zoho` problems pass validation and are pushed to `claude/mock-15` (commit `15ba92b4d`). I didn't open a pull request, as the brief says, and I sent the coordinator the summary.

The problems, in slot order:
1. `lamp-steps-snake-count`
2. `board-letters-turn-around`
3. `token-from-allowed-digits`
4. `ring-walk-seat-finder`
5. `combo-bill-one-part-free`
6. `one-way-ring-auto-booking`
7. `night-bus-two-waiting-lines`

What I trust least:
- **Step players:** the visuals dry run wasn't run for these problems, because the tool refuses the `COMPANIES` folder.
- **Time limits:** the C or C++ references for problems 4 and 7 use more than a quarter of the limit (291 ms and 264 ms of 1000 ms). The validator only warns about this.
- **Problem 6:** one of its wrong solutions, `both-directions`, may already fail sample 1, which would make it a weak trap.

The duplicate check found one repeated title, "Film set ka call board", in the `CONCURRENCY` and `JAVA` folders. It isn't from this work, so I left it alone.

---

