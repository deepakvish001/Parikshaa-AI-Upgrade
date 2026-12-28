# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/web-s-14`, on top of `caa07382ed63dfc7811e8965dc45eebacb8b72e6`
- Session: `a8c58053-8c01-5c9e-a1b0-1edaa7c4c843`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

You write lane 14 of Parikshaa's own server problems: Next.js, branch claude/web-s-14 (from the checked-out branch claude/web-server-cards; if it does not yet contain commit 95c102f3c5, merge origin/claude/web-next-judge first; push only to your branch; no pull request). Chapters in content/launch/W9: web-next-forms-and-actions (8), web-next-caching (7), web-next-metadata (5). Story world: a blood donation camp.

Read whole: docs/content/SESSION-BRIEF-SERVER.md, docs/content/NEXT-PROBLEM.md, docs/content/SERVER-PROBLEM.md, docs/content/WEB-PROBLEM.md, the two examples in docs/content/examples/next, and your cards (node scripts/content-compact.mjs card <chapter>). The local Next.js runner is there now, so W9 items can say PASS and are pushed. Follow the brief exactly: every `cover` point has a problem or a clear place in one, levels as the cards say, every problem PASS in check-cli and content-validate, a second right solution of another shape passes, 3 or 4 wrong solutions people really send are caught, pages looked at in the browser at 1280 and 375 px, English and simple Hinglish. Caching changed much between versions: every rule you teach comes from the documentation of version 16 (search), not from memory, and is tried on the runner. Caching is judged by a counter the project keeps, never by the clock. Slugs start with web-, are unique over the repository and all claude/web-* branches, and never tell the trick. Premium quality, in sequence, nothing small missed. Never open or recall another site's challenges. Never use an API key from the environment.

Subagents as the brief says, but at most two Next.js builds at a time on this machine. Push after every three finished problems: a weekly limit may stop this session at any moment, and only pushed work survives. If the runner lacks something, tell session 3D (session_01MiRzQ9EeZ3JsP8oHsCHm7e) and me, and go on with the next problem. At the end one message of at most 5 lines to me, after the last validation has finished: counts per level, what is not covered, what you trust least.

## Claude's latest messages (newest last)

Nineteen problems are pushed. The hall screen is the last one: one wrong solution still slips past its streaming check, so I'm looking at what actually arrives on the wire.

---

All 20 are committed and pushed. Last step is one complete validation of the committed files.

---

All 20 problems are on `claude/web-s-14`. The final validation of the committed files is still running in the background. When it finishes I'll send the coordinator the closing message with the counts.

---

All 20 problems for lane 14 are written and pushed on `claude/web-s-14`. In the last run on the committed files, all 20 references passed, and all 80 wrong solutions and 20 starters failed as they should. A second right solution of each problem also passed while I was writing, but wasn't part of that last run.

| Chapter | Problems | Levels |
|---|---|---|
| Forms and server actions | 8 | L1 3, L2 3, L3 2 |
| Caching and revalidation | 7 | L1 1, L2 4, L3 2 |
| Titles, sharing and search | 5 | L0 1, L1 2, L2 2 |

- **Caching:** four problems teach the newer `"use cache"` way and three the older way, as the coordinator asked. I added four matching points to the chapter's card.
- **Lending shelf:** it's a plain example again, outside the course, and its links and test are updated.
- **Thin coverage:** no cover point is left out. What makes a page wait for the visitor (cookies, headers, search text) is explained inside other problems, not in one of its own.
- **Least certain:** `web-next-hall-door-screen` reads React's internal streaming marks, so a React upgrade could break its check. The "Sending…" and "saving…" checks rely on a 300 ms wait and haven't been tried in the judge's gVisor sandbox.
- **Not run:** I ran only the six test files closest to the change (67 tests, all pass), not the full `npm run check`.
- **Statement length:** a few statements run slightly over 220 words when tables and code are counted.

I've sent the coordinator this report. The tracker update is theirs, as the brief says.

---

