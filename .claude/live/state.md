# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/sql-4`, on top of `dcd34bde358d2c03900f7b9428b64f4fb8663999`
- Session: `d169f00f-c70b-5b6f-ba6a-a809885de1d8`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-SQL.md and follow it exactly: fast, four writers at a time, top quality, hard datasets. Your branch: claude/sql-4 (create it from the commit you are on if it is not checked out, and push only there). The coordinator is the session that created you.
Your share: modules 8, 9 and 10 of docs/content/curriculum/sql.json (sql-ctes 16, sql-analyst 28, sql-top 18: 62 problems, the counts per level of each chapter are there). These are the hardest: what a data analyst or engineer meets in the last interview round.
Story worlds: food delivery app, learning app, payments app, telecom, warehouse, music streaming.

## Claude's latest messages (newest last)

The interview mix chapter (9 problems) is committed and pushed: 53 of 62 are in. Only the two hard logic writers are left.

---

Hard logic 101-105 all pass. I'm waiting on the last writer (106-109), then I'll commit the chapter, run the duplicate check and validate the whole bundle.

---

All 62 are written and committed; I fixed one sample that a wrong query could fail, and I'm now checking the whole bundle before reporting.

---

All 62 problems for modules 8, 9 and 10 are written, committed and pushed to `claude/sql-4`, and I sent the coordinator the counts and weak spots. I didn't open a pull request, as the brief asks.

- **Counts:** L2 12, L3 34, L4 16, matching the curriculum.
- **Checks:** every item passed when run locally, without the sandbox. The full bundle also passes its schema and rule checks (those run no SQL), and the duplicate check found none.
- **Late fix:** after the writers finished, I changed one warehouse reorder sample that a wrong query could fail, and re-validated that item.

What I trust least:
- **Language:** nobody has reviewed the Hinglish or the editorials.
- **Rules:** the writers chose how ties and boundaries are decided, so those are worth a read.
- **Very hard one:** `sql-wallet-expiring-credit-statement` needs a recursive query that carries JSON state. It may be too hard for learners, and it should be checked on the judge's SQLite version.
- **Samples:** in a few problems, some wrong queries fail the second visible sample (the first still passes them). This affects the four hard logic problems at positions 106–109 and the music artists' play-share one.

---

