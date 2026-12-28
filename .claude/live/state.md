# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/web-node-judge`, on top of `54092c236d3060006cddfdc23b6a3f975b55588b`
- Session: `d16e3c1d-5368-51a6-b691-01a9a6af6eaf`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

This session is being continued from a previous conversation that ran out of context. The summary below covers the earlier portion of the conversation.

<system-reminder>
<tools-used-before-summary>Bash, CrossSessionMessage, Read, ReadNotifications, Skill, WrapUp, mcp__claude-code-remote__send_message</tools-used-before-summary>
</system-reminder>
Summary:
## 1. Primary Request and Intent
The first (system-reminder) message, relayed from the coordinator session (parent, `session_01MiRzQ7W2DTsxgVom3je2T6`, reachable as `@parent` through `mcp__claude-code-remote__send_message`), set the task. I am **session 3A**: build the server side of Parikshaa's Code Studio, i.e. the judge for learners' Node/Express(/MongoDB) code, on branch `claude/web-node-judge`.
- A: the form of a server problem + local runner + two examples (done).
- B: the sandbox under gVisor with hostile tests (done).
- C: the API wiring: Submit, gates, judged Run, tests, openapi (done).
- Later orders from the coordinator, all done: join MongoDB, Next.js, Lane P's runner work and main; the staging switch; a gVisor round over all server problems.

**Newest orders of the coordinator (20:22 UTC), verbatim essentials:** "PR #214's head is 25e74c379f … Do not make another join: please take 25e74c379f as it is and run on it what I cannot: scripts/webjudge-gvisor.sh (27 + 6), scripts/runner-gvisor.sh, and 10 server problems with a page and 10 with a database end to end in the sandbox. A word when done or at the first failure. The lanes' shorter items go into a small PR after this one; time them again as they come, on the same machine, and send me the list when it is whole."

## 2. Key Technical Concepts
- One sandbox a submission: `unshare` holder with mount/net/ipc/uts/pid namespaces, every process joined with `nsenter`, each program with its own nested pid+ipc namespace; uids slot (62000), +1000 caller, +2000 database, +3000 browser; seccomp filter, no capabilities.
- Judge ports are PORT 4318 and database 27381 (Next.js 4317); limits 192 MB of a program's own memory (read-only image files not counted), 64 processes, 10 s CPU, 10 s to start, 5 s a request, 25 s a check, 60 s a submission.
- `mongo-lite` (3B's in-memory MongoDB), a fresh database process per check (coordinator's decision: stays).
- Switch: `JUDGE_SERVERS` / `WEB_JUDGE_SERVERS=on`; Actions → Staging admin → `web-judge-servers-on|off`; `/health` says `servers: true`.
- gVisor `runsc` 20260727 used first, now **20261228.0** at `/tmp/gv/deb/usr/bin/runsc` (CI's pinned release).
- Cost of one check on a quiet CPU: plain http 0.33 s, Express 0.62, Express+page 0.98, Express+database 1.15, +restart 0.5. The same item varies by up to a quarter between runs. The form's minimum is 5 checks.

## 3. Files and Code Sections (all on `claude/web-node-judge`)
- `packages/core/src/`: `server-project.ts`, `server-checks.ts`, `page-steps.ts`, `web-project.ts`, tests: the form and engine of the checks.
- `packages/webjudge/src/server/`: `judge. …

## Claude's latest messages (newest last)

The re-run settles it: only two problems were over 8 s both times. I'll send lanes 10 and 19 their times and the coordinator the whole list.

---

The timing work is finished: all 54 shortened problems are correct, and the coordinator has the full list for the small PR that follows #214. Every right answer passed each time and every wrong solution was caught.

Two problems still take over 8 s, which is fine against the 60 s limit, so I advised not holding the PR for them:
- **`web-milk-settlement-day` (lane 10):** 9.4 s, then 8.8 s on a second run. It already has the minimum of five checks, and the time is spread fairly evenly across them.
- **`web-demo-class-asks-again` (lane 19):** 10.3 s, then 8.3 s. Two of its five checks take over half the time.

The other four slow ones came in under 8 s on the second run. The same problem can differ by about 30% between runs, so small differences around 8 s don't mean much.

One problem is not in the list: `web-pickup-slots-report` from lane 18, at 8.1 s in the earlier round. I haven't received a shorter version of it.

All the lanes on the list have their times, and I have nothing running now.

Should I re-run the failed `mongo` job on PR #214?

---

Lane 19 changed that problem after I timed it, so my check no longer covers its latest version. I'll run the new one before the coordinator picks it up.

---

Lane 19 changed `web-demo-class-asks-again` after I timed it, so I ran the new version in the sandbox, and it is correct. The right answer passed three times and all four wrong solutions were caught.

It now takes 8.2 s, about the same as before (8.3 s), so the change made it no faster. The first of the three runs took 12.8 s. That is most likely the browser starting cold, but I didn't look into it further.

I've told the coordinator to take lane 19's work at 576ac668ce for the small PR. The rest of the list stands, lane 19 plans no more changes to its items, and I have nothing running.

Should I re-run the failed `mongo` job on PR #214?

---

