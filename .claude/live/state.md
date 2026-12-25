# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/cp-27`, on top of `45d27a32683bdbc0b23b2a8d963dc9b911d8d3f7`
- Session: `7ea7108a-db6f-5f19-bf3c-302b51210083`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-CP.md and follow it exactly: fast (2 to 3 hours for everything), four writers at a time, top quality, hard tests. Your branch: claude/cp-27 (create it from the commit you are on if it is not checked out, and push only there). The coordinator is the session that created you.
Your share, 60 reserved problems: the whole pool contests-s9 (ten rounds of six).
Story world: kabaddi, kho-kho, wrestling, athletics, coaches.

## Claude's latest messages (newest last)

Problems 52–56 are pushed, so 45 of 60 are in. I'm waiting on the writers for 33–46 and 57–60.

---

Problems 1–32 and 40–56 are pushed to `claude/cp-27`. That is 49 of 60, not the 52 I just put in the recap (and my earlier "45" should have been 42). Writers are still on 33–39 and 57–60.

---

56 of 60 are pushed to `claude/cp-27`. The writer for 57–60 is still checking its four; after that I'll build the slots file, run the duplicate check and report to the coordinator.

---

All 60 `contests-s9` problems and their slots file are pushed to `claude/cp-27` (commit `45d27a326`), and the coordinator has the report. There are 15 L1, 20 L2 and 25 L3.

Every problem passed validation and its dry run in its writer's batch. I did not re-run all 60 together.

Worth a second look:
- **Ratings:** problems 40 and 46 are rated 100 above their slot because the writer judged them harder. Their rounds still go from easy to hard.
- **Classic ideas with a changed rule:** 34, 35, 38, 43–46, 58 and 60. The checks that nothing copies an existing contest problem were from memory only.
- **Timing:** 41 (JavaScript) timed out once under heavy load and passed on reruns. 47 (Java and JavaScript) used more than half its time limit under load.

The duplicate check found one repeated title between two older S0 and S1 problems ("Children's Day ki toffees"). It is outside my share, so I left it unchanged.

---

