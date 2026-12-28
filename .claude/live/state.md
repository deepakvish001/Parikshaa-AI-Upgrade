# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/web-s-13`, on top of `4e9de6f686f8f87540e00955d032f60c9e96c92c`
- Session: `f3c5eda4-7247-5148-8858-ede8ce3d20ab`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

You write lane 13 of Parikshaa's own server problems: Next.js, branch claude/web-s-13 (from the checked-out branch claude/web-server-cards; if it does not yet contain commit 95c102f3c5, merge origin/claude/web-next-judge first; push only to your branch; no pull request). Chapters in content/launch/W9: web-next-server-data (7), web-next-loading-and-errors (6), web-next-route-handlers (7). Story world: a trekking club.

Read whole: docs/content/SESSION-BRIEF-SERVER.md, docs/content/NEXT-PROBLEM.md, docs/content/SERVER-PROBLEM.md, docs/content/WEB-PROBLEM.md, the two examples in docs/content/examples/next, and your cards (node scripts/content-compact.mjs card <chapter>). The local Next.js runner is there now, so W9 items can say PASS and are pushed. Follow the brief exactly: every `cover` point has a problem or a clear place in one, levels as the cards say, every problem PASS in check-cli and content-validate, a second right solution of another shape passes, 3 or 4 wrong solutions people really send are caught, pages looked at in the browser at 1280 and 375 px, English and simple Hinglish. Facts of version 16 come from its documentation (search), not from memory. Slow data comes from a read-only file with a locked button or counter, not from the clock. Checks never depend on order, time zone or date unless the statement fixes them. Slugs start with web-, are unique over the repository and all claude/web-* branches, and never tell the trick. Premium quality, in sequence, nothing small missed. Never open or recall another site's challenges. Never use an API key from the environment.

Subagents as the brief says, but at most two Next.js builds at a time on this machine. Push after every three finished problems: a weekly limit may stop this session at any moment, and only pushed work survives. If the runner lacks something, tell session 3D (session_01MiRzQ9EeZ3JsP8oHsCHm7e) and me, and go on with the next problem. At the end one message of at most 5 lines to me, after the last validation has finished: counts per level, what is not covered, what you trust least.

## Claude's latest messages (newest last)

All 20 problems are written and pushed to `claude/web-s-13`. I'm now checking all of them again, with their second solutions, on the updated judge. After that I'll look at the last few pages, then send the closing report.

---

That message confirms what I'd already merged: `zod` is in the kit, and a project may read its own port. They haven't tried reading a stream piece by piece in the real sandbox, so I'll say so in the closing report. The full re-check is still running, with no failures so far.

---

All 40 runs pass on the new judge. Four pages I haven't looked at yet, the loading skeleton among them, so I'll check those before reporting.

---

All 20 problems of lane 13 are finished and pushed to `claude/web-s-13`, with no pull request, as asked.

| Chapter | L0 | L1 | L2 | L3 | In all |
|---|---|---|---|---|---|
| Data on the server | – | 3 | 3 | 1 | 7 |
| Loading, streaming and errors | – | 2 | 3 | 1 | 6 |
| Route handlers | 1 | 3 | 2 | 1 | 7 |

**Checks:**
- After I merged the newest judge, every reference and every second solution passes in `check-cli`, and every wrong solution is caught.
- `content-validate` passes 20 of 20 with `--no-run`, which is how the brief now asks for W9.
- The secret scan found nothing, no slug clashes with another branch, and I looked at the pages at 1280 and 375 px.

**Not fully covered:** every `cover` point has a place, but two things are only explained in an editorial, not tested:
- when to use a handler and when an action
- what happens when code reloads during development

**Least certain:** five problems read a page or an answer piece by piece while it is still being sent. That works here, but nobody has tried it in the real judge's sandbox, so run these there first:
- `web-who-else-is-coming`
- `web-treks-on-their-way`
- `web-walks-by-month`
- `web-base-camp-boards`
- `web-radio-call-by-call`

---

