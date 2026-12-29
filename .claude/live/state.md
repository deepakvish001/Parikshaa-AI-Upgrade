# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/proof-profile`, on top of `b34a3e82195de4f73bf3563178c9d49b2a671a6d`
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

All 21 browser specs pass. Two failures I didn't expect turned up, one in console and one in store. The console one is mine: my new audit actions have no words. Checking both.

---

The store failure is a 10-second setup timeout while the machine was overloaded. I'll rerun it alone to be sure of that, and add the missing audit words.

---

Both pass now. Sending the report to the coordinator.

---

Lane P1 is finished and pushed to `claude/proof-profile` (commit `b34a3e8219`), and I've sent the coordinator the full report. There is no PR and nothing is deployed. The new switch, `profilePage`, is off by default.

**What was built**
- **Usernames:** one username now belongs to one person across every site. A name that is changed or given up never goes to anyone else. Migration 0125 also settles names that already clash between sites.
- **Public page at `/u/<username>`:** the server writes the page. If a profile is private, under 18, hidden or deleted, everyone sees the same "not found" page. An old username leads to the new one.
- **Share cards:** there is a wide card and a phone-story card, each with a QR code. The page also has copy link, WhatsApp and LinkedIn buttons.
- **Verified solves and Pramaan Score:** this section is connected to lane P2's code. It stays hidden until P2 supplies real numbers.
- **Staging:** the Staging admin workflow has new `profile-page-on` and `profile-page-off` commands.

**Test results**
- **Still failing:** two API tests fail until the coordinator regenerates `docs/openapi.json`, which this lane may not change.
- **Unit tests:** everything else passes. One store test timed out while the machine was overloaded and passed when rerun alone. I fixed one console failure and reran only that file.
- **Browser tests:** all 21 I ran pass in Chromium, including the new page in light and dark at laptop width and 320 px. I did not run Firefox or Safari's engine.
- **Vercel:** the `/u/` route is tested only by its rules, not on a real deploy.

**Left out, or for the owner**
- **Codeforces ratings:** I couldn't open Codeforces' rules from this session, and the brief says to read them first. Links to other coding sites show as "Not verified", with no numbers.
- **Names in Hindi or other scripts:** the share card shows the @username instead.
- **Privacy text:** the starter wording doesn't yet mention the Pramaan Score or the option to appear in  …

---

