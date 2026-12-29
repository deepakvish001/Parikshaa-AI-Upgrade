# Live state at the last autosave (the time is in the autosave commit)

- Branch: `deepakvish001/wonderful-einstein-ng2hnh`, on top of `a356eed17ece3889da4b9e332075abd478085682`
- Session: `e1ac5341-5f7a-5ec3-b5bd-46e245b8d797`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

You are lane P4 of a parallel build the owner asked for on 29 Dec 2026, and the others wait for you, so be quick and exact. Read CLAUDE.md, then docs/learn/PROOF-BUILD.md (the shared rules, "Sabke niyam", and section P4 are your whole brief), then docs/STAGING.md section 2a. Do not follow the "new session" steps of docs/HANDOFF.md: your work is only this lane.

Build P4 on branch claude/proof-words-import (from deepakvish001/wonderful-einstein-ng2hnh): when a live content item's new version differs from the published one only in its words, the import keeps what was built for it (tests, stored test pointers, samples' expected output, visuals) and does not call the runner; every other gate still runs. All problem schemas: dsa-problem, sql-problem, web-problem (its checks and files are not words). Read packages/api/src/content-import*.ts, content-uploads.ts, content-gates.ts, content-publish.ts. Compare the item without its words, both sides computed by the same code; `built` after publishing holds only references, so check that every kind of stored test survives the new version and a learner's Submit still judges. Samples' explanations are words but their input and expected output are not. Fall back to the full path at the least doubt. Report such items as PASS (words only) in the import's report.

The coming import is about 8,668 problems, most of them live on staging as version 1, on a VM with 2 CPUs and 8 GB and a Supabase database: measure 300 items locally on a real Postgres and make it fast (the duplicate check and per-item round trips are the likely costs). Update docs/STAGING.md section 2a. No migration unless truly needed (0128).

Done means: tests including one that changes a single hidden test byte and shows the full path is taken, typecheck and the api and store tests pass. Commit, push, no PR, no deploy, then send_message to session_01MiRzQ5zSSZKV3vcwcPxfqo with branch, commit, the measured time and anything left. Decide small questions yourself with sensible defaults and say what you chose.

## Claude's latest messages (newest last)

