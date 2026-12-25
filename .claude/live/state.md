# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/classic-1`, on top of `d0e0dec61c2ed173e52c219d58f545967aa1bec1`
- Session: `82d348af-94cf-5946-ab7e-91fc684a3f90`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-LANGUAGES.md (above all its last section: "Interview classics") and docs/content/COMPACT-PROBLEM.md and follow them exactly: fast, all writers at once, about 30 minutes in all. Your branch: claude/classic-1 (push only there; content/incoming is ignored by git, commit content/launch). The coordinator is the session that created you.
Your chapter (10 problems): classic-words-and-numbers.

## Claude's latest messages (newest last)

I wrote the 10 "Words and numbers" problems (6 L1, 4 L2), committed them and pushed to `claude/classic-1` (`e1f8c5ed2`), and sent the coordinator the summary. As the brief asked, I opened no pull request.

Both writers report every problem passes validation in all five languages; I didn't re-run that myself. The duplicate check I ran found 0 duplicates.

What I trust least:
- **Hinglish and editorials:** nobody proofread them separately.
- **Dry runs:** they build, but some have warnings nobody read (3 of problems 6–10, at least).
- **Time limits:** the deliberately slow solutions weren't re-timed on a busy machine.
- **Reverse words:** the uneven spaces must survive any later import that trims input lines.

---

The coordinator asked for one more chapter, `classic-trees` (10 problems). The latest usage reading is 4%, so I've started it with two writers, who push to `claude/classic-1` as problems pass.

---

Problems 6–10 are reported as passing and pushed. I'm waiting for 1–5.

---

All 10 `classic-trees` problems (3 L1, 7 L2) are pushed to `claude/classic-1`, and I've told the coordinator. The writers report every one passes validation in all five languages; I didn't re-run that. The duplicate check I ran found 0 duplicates.

What I trust least:
- **Wording:** nobody proofread the Hinglish or the editorials, and a few problems have warnings (dry-run or word-count).
- **Two-crates problem:** it asks for the actual pair (lightest first crate, or `0 0`), not just yes or no.
- **Tree-counting problem:** the answer is taken mod 1,000,000,007, with `n` up to 3000.

---

