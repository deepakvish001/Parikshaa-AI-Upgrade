# Live state at the last autosave (the time is in the autosave commit)

- Branch: `deepakvish001/wonderful-einstein-ng2hnh`, on top of `a356eed17ece3889da4b9e332075abd478085682`
- Session: `a213238a-7a5f-56a7-91d3-5dc8776b1824`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

You are lane P1 of a parallel build the owner asked for on 29 Dec 2026. Read CLAUDE.md, then docs/learn/PROOF-BUILD.md (the shared rules, "Sabke niyam", and section P1 are your whole brief), then docs/learn/DESIGN-SYSTEM.md. Do not follow the "new session" steps of docs/HANDOFF.md: your work is only this lane.

Build P1 completely on branch claude/proof-profile (from deepakvish001/wonderful-einstein-ng2hnh): the public profile at /u/<username>, one username for one person across the whole platform, and the share card. Start from what exists: prep_profiles (migration 0044), packages/api/src/prep-community*.ts, achievement-card.ts, public-*.ts pages, packages/web/src/learn/LearnProfile.tsx, profile-edit.tsx, profile-heat.tsx, badges. Your migration is 0125.

Lane P2 (claude/proof-verified) will push an early `proofOf(learner)`; until then code against a small interface of your own that returns nothing, and hide that part of the page. Routing of /u/* on Vercel (deploy-web, vercel output, page-headers) is yours too.

Done means: tests (API, store, web, an e2e spec at laptop light, laptop dark and 320 px with axe), typecheck, build:clients and budget pass; private, under-18, renamed and released usernames, reserved words and races for one name are all tested; screenshots looked at by you. Commit and push after each slice, no PR, no deploy. When done, or if blocked on another lane, send_message to session_01MiRzQ5zSSZKV3vcwcPxfqo with branch, commit, what was built, what you checked and what is left. Decide small questions yourself with sensible defaults and say what you chose.

## Claude's latest messages (newest last)

