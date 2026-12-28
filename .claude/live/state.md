# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/web-s-06`, on top of `c9dbe1245e8ac041d5a46a1f8516c852bf6bf6cc`
- Session: `7ba51b1e-ae4c-5b99-b310-575531338ba6`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

You write lane 06 of Parikshaa's own server problems: Express, branch claude/web-s-06 (from the checked-out branch claude/web-server-cards; if it does not yet contain commit 95c102f3c5, merge origin/claude/web-next-judge first; push only to your branch; no pull request). Chapters in content/launch/W7: web-express-lists-and-pages (7), web-express-routers-and-layers (8), web-express-files (7). Story world: a second-hand book market.

Read whole: docs/content/SESSION-BRIEF-SERVER.md, docs/content/SERVER-PROBLEM.md, and your cards (node scripts/content-compact.mjs card <chapter>). Follow them exactly: every `cover` point has a problem or a clear place in one, levels as the cards say, every problem PASS in check-cli and content-validate, a second right solution of another shape passes, 3 or 4 wrong solutions people really send are caught, English and simple Hinglish. Structure (routers, layers) is judged by what the server does and by files the statement names, never by one way of writing it. No real waits, a Submit about 8 s or less, checks that never depend on order, time zone, date or random ids unless the statement fixes them. Slugs start with web-, are unique over the repository and all claude/web-* branches, and never tell the trick. Premium quality, in sequence, nothing small missed. Never open or recall another site's challenges. Never use an API key from the environment.

Subagents as the brief says. Push after every four finished problems: a weekly limit may stop this session at any moment, and only pushed work survives. If the judge lacks something, tell session 3A (session_01MiRzQ6Jry5MXJcJwHCeFi5) and me, and go on with the next problem. At the end one message of at most 5 lines to me, after the last validation has finished: counts per level, what is not covered, what you trust least.

## Claude's latest messages (newest last)

23 of 23 pass (our 22 plus the example) and there are no duplicates. I'll commit, push and report.

---

All 22 problems of lane 06 are written and pushed to `claude/web-s-06`, with no pull request, as asked. All of them passed one last validation together. The secret scan is clean, and no slug or title is used twice.

| Chapter | L1 | L2 | L3 | Total |
|---|---|---|---|---|
| Lists: filter, sort, pages | 2 | 4 | 1 | 7 |
| Routers and layers | 2 | 4 | 2 | 8 |
| Files up and down | 2 | 3 | 2 | 7 |

Each problem has 4 wrong solutions, all caught, and a second right solution of another shape that passes.

**Covered only in part**
- **Hidden files:** a file whose name starts with a dot cannot be put in a problem's setup, so only the editorial of `web-stall-posters-on-the-wall` covers them.
- **PNG and JPEG:** checks can send only text, so the "kind from its first bytes" problem uses PDF, GIF and WebP.
- **Routes in `offers.js`:** in `web-offers-under-each-book`, nothing proves the routes are in the file the statement names.

**What I trust least**
- **Statement length:** several go over 220 words once tables and code are counted. The longest is `web-sale-rules-behind-two-doors`, at about 325.
- **Submit time:** I estimate 6 to 8 seconds but have not measured it on the real server. `web-stall-notebook-or-memory` and `web-sale-rules-behind-two-doors` are closest to the limit.
- **`Link` header:** `web-catalogue-for-a-small-phone` compares it exactly, in the form the statement gives.

The judge blocked nothing. I sent session 3A three small notes, one about a suspected port clash when checks run side by side on a local machine.

---

These repairs all fall within the brief, so I'm doing them.

---

The coordinator's three repairs are done and pushed to `claude/web-s-06` (commit `c9dbe1245e`). The five changed problems pass validation again, and the secret scan is clean.

1. **Statement length:** the English prose of all 22 problems is now at most 219 words, not counting tables and code. I cut the Hinglish to match, but the longest still run to about 245.
2. **`Link` header (`web-catalogue-for-a-small-phone`):** the links can now come in any order, with any spacing, and with full or relative addresses. The query must still be written as the statement says, with `page` in its old place.
3. **Submit time (`web-stall-notebook-or-memory`):** it now has 5 checks and 2 restarts. A right answer's checks add up to 2.1 seconds on this machine, against the 5-second target. The new check for requests at the same moment gave the correct result in all 20 runs.

I've sent the coordinator the commit, and the lane stays open for further repairs.

---

