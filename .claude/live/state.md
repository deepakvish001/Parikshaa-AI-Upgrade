# Live state at the last autosave (the time is in the autosave commit)

- Branch: `deepakvish001/wonderful-einstein-ng2hnh`, on top of `a356eed17ece3889da4b9e332075abd478085682`
- Session: `415c02bb-264f-5a4e-82b4-5d8d83f65af6`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

You are lane P2 of a parallel build the owner asked for on 29 Dec 2026. Read CLAUDE.md, then docs/learn/PROOF-BUILD.md (the shared rules, "Sabke niyam", and section P2 are your whole brief), then docs/learn/DESIGN-SYSTEM.md. Do not follow the "new session" steps of docs/HANDOFF.md: your work is only this lane.

Build P2 completely on branch claude/proof-verified (from deepakvish001/wonderful-einstein-ng2hnh): the follow-up questions on a learner's own accepted code that make a solve "Verified", the later re-check, the Pramaan Score (300 to 900) and its append-only history with appeal. Your migration is 0126. Look first at practice.ts, the judge queue, packages/runner, packages/viva, integrity.ts, the learn workspace and the review queue, and reuse them.

FIRST, within your first slice, push the contracts other lanes need, even if empty inside: `proofOf(learner)` (P1's profile page) and the question engine's interface for "ask about this accepted code" (P3's contests), and send_message to session_01MiRzQ5zSSZKV3vcwcPxfqo with their file paths. Then build the inside.

Learner code is hostile: every question is made and answered by running code only on the existing sandboxed runner, through its queue, with a small budget (staging has 2 CPUs), and the right answer never reaches the browser before the learner has answered. A question whose answer is not the same on two runs is thrown away. When the judge is busy the learner's Submit is never slowed: the questions wait.

Done means: tests (core, store, API, web, an e2e spec from Submit to Verified to a score row, at laptop light, dark and 320 px with axe), typecheck, build:clients and budget pass; the score formula has property tests (never outside 300 to 900, practice alone never above 600, only the two allowed causes lower it, the history always sums to the score). Commit and push after each slice, no PR, no deploy. When done, or if blocked, send_message to the coordinator session above with branch, commit, what was built, what you checked and what is left. Decide small questions yourself with sensible defaults and say what you chose.

## Claude's latest messages (newest last)

I'll read the brief and set up the branch first.

---

