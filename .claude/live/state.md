# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/proof-verified`, on top of `daec3be608da7e6fafc7f4bf2f1283e7fe4c2920`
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

Merged code typechecks, builds and stays inside the budget. Now the tests that the merge could affect, on the joined code, split so they don't fight for CPU.

---

One of my own web tests failed. It passed before the merge, so I need to know why before pushing.

---

It passes alone three times, so it's load-dependent. I'll reproduce it under load to see the actual cause instead of assuming.

---

The coordinator asked for the joined branch to be merged into mine. That's done and pushed: `claude/proof-verified` is at `daec3be608` and ready to join for the staging deploy.

- **Conflicts:** only the two the coordinator expected, in the Staging admin workflow and its test. Both sides' commands are kept.
- **Checked on the merged code:** typecheck, client build and size budget pass. So do all 745 console tests, the API and store tests closest to this work, and the browser test from Submit to a score row.
- **One test fixed:** one of my web tests failed when the machine was very busy, because the page took over a second to load. It now loads the page first and passes under load. An older test, `lanes.test.tsx`, can fail the same way; I left it alone.
- **Not rerun:** the full API, store and web suites were run before the merge, not after it.
- **Waiting on the coordinator:** two OpenAPI tests fail until `docs/openapi.json` is regenerated on the joined branch.

Nothing in this lane blocks the deploy. On staging, watch the first few question sets, because the judge time they take hasn't been measured there.

---

