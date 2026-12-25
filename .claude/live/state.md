# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/mock-9`, on top of `c7193a8d2fca495e37b5a246388f0d0cfd089fff`
- Session: `fa3fa9ae-c521-50ef-91a1-5e3351dbfbd1`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-MOCKS.md and follow it exactly: fast, all writers at once, about 30 minutes in all. Your branch: claude/mock-9 (push only there). The coordinator is the session that created you.
Your companies (8 problems): mocks-goldman-sachs.

## Claude's latest messages (newest last)

The three writers are running in parallel: problems 1–3, 4–6 and 7–8. I'll check, commit and push once they report.

---

Problems 7 and 8 passed (`trolley-robot-changing-gears`, 44 tests, and `share-limit-ledger-replay`, 52 tests), as reported by their writer. It noted that for problem 8 a C++ brute-force solution might still finish in time. I'm waiting on the writers of problems 1–6 before committing.

---

Problems 4–6 passed too (`onion-godown-rent-single-deal`, `caterer-repeat-orders-half-pay`, `talent-board-expected-points`), as reported by their writer. Five of the eight are done. I'm still waiting on problems 1–3 before running the slots and duplicate checks, committing and pushing.

---

All 8 Goldman Sachs-style mock problems passed validation and are pushed to `claude/mock-9` (commit `c7193a8d2`). I told the coordinator, and opened no pull request, as the brief asked.

The duplicate check found one title clash between an older CONCURRENCY item and a JAVA item, neither from this set.

What I trust least:
- **Problem 3:** the Python reference takes about 1.7 s of its 3 s limit, over the half-limit target, so a slow judge could be tight.
- **Problem 8:** only the Python brute force is shown to time out; a C++ one might pass.
- **Dry runs:** the `COMPANIES` folder has no `manifest.json`, so the writers ran them on a scratch copy with a borrowed manifest.
- **Hinglish:** the text for problems 4–6 has had no second reader, and problem 7's editorial has a "numbers differ" warning that its writer judged harmless.

---

