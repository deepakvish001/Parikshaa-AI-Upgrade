# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/web-s-05`, on top of `06fbdff56fc639e329d8aac6d0faf7d0d1aad2be`
- Session: `cc20b0b1-b468-50e0-99e2-a66580b7c0bc`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

You write lane 05 of Parikshaa's own server problems: Express, branch claude/web-s-05 (from the checked-out branch claude/web-server-cards; if it does not yet contain commit 95c102f3c5, merge origin/claude/web-next-judge first; push only to your branch; no pull request). Chapters in content/launch/W7: web-express-validation (8), web-express-rest-design (8), web-express-errors (7). Story world: a district sports meet.

Read whole: docs/content/SESSION-BRIEF-SERVER.md, docs/content/SERVER-PROBLEM.md, and your cards (node scripts/content-compact.mjs card <chapter>). Follow them exactly: every `cover` point has a problem or a clear place in one, levels as the cards say, every problem PASS in check-cli and content-validate, a second right solution of another shape passes (with zod and without, where the statement leaves it open), 3 or 4 wrong solutions people really send are caught, English and simple Hinglish. No real waits, a Submit about 8 s or less, checks that never depend on order, time zone, date, random ids or a library's exact wording unless the statement fixes them. Slugs start with web-, are unique over the repository and all claude/web-* branches, and never tell the trick. Premium quality, in sequence, nothing small missed. Never open or recall another site's challenges. Never use an API key from the environment.

Subagents as the brief says. Push after every four finished problems: a weekly limit may stop this session at any moment, and only pushed work survives. If the judge lacks something, tell session 3A (session_01MiRzQ6Jry5MXJcJwHCeFi5) and me, and go on with the next problem. At the end one message of at most 5 lines to me, after the last validation has finished: counts per level, what is not covered, what you trust least.

## Claude's latest messages (newest last)

Two "phone rakha" wordings are left. I'll fix them, check that item again, and push.

---

All 23 problems of lane 05 are pushed to `claude/web-s-05`, and all pass `check-cli` and `content-validate`. That covers `--unsafe-local` runs only, not the sandboxed judge.
- **Counts:** validation has 8 (L0 1, L1 3, L2 3, L3 1), REST 8 (L1 3, L2 4, L3 1) and errors 7 (L0 1, L1 2, L2 3, L3 1), as the cards ask.
- **Not covered:** every `cover` point has a place. `OPTIONS` requests are not checked, and slow readers of a download appear only in an editorial.
- **Trust least:** `web-results-sheet-download` (one of its rules reads the log), `web-bib-counter-answers` (may be heavy for L1) and `web-officials-duty-desk` (longest statement, about 230 words against the 220 limit).
- **Judge:** local runs side by side probably take each other's port (5 odd results in about 800 runs, 0 in 528 with separate ports). I told session 3A about the port problem; re-run a single odd FAIL.

---

Now both statements to within 220 words, then all 23 in one validation from the repository's root, in the background.

---

The error that stopped the W7 bundle is fixed and pushed (`06fbdff56`), and I sent the coordinator the commit.

- **Broken sheet:** the deliberately broken `next.json` in `web-scoreboard-bad-day` is now stored as text inside `item.json`, not as a file of its own. The learner still sees the same cut-off sheet.
- **Duty desk statement:** `web-officials-duty-desk` is now 218 words in English and 219 in Hinglish, within the 220 limit.
- **Judge:** I merged the newest `claude/web-node-judge`, which gives each local run its own port.
- **Validation:** all 23 pass together on that judge with `--unsafe-local`. The whole W7 folder with its manifest also passes 24 of 24 with `--no-run`, which checks the format only.

---

