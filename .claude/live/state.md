# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/web-next-judge`, on top of `8903e83e8e2021984fdf281e82bf881e9133d692`
- Session: `0266d73a-bdc9-5d66-b02c-2e5884675ec2`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

You make it possible to write and check Next.js problems for Parikshaa's Code Studio, although our present server is too small to judge them for learners. Branch claude/web-next-judge, made from the checked-out branch claude/web-lane-studio; push only there; no pull request; no deploy. Read docs/learn/WEB-STUDIO.md, part three (its measurements of Next.js too), packages/webjudge, packages/core/src/web-checks.ts and docs/content/WEB-PROBLEM.md.

First, within about 25 minutes, push the FORMAT and a local runner, so that writing sessions can start: a web problem whose setup says it is a Next.js project (App Router, version 16 pinned, React as its dependency, TypeScript and JavaScript, no network, no fonts or pictures from the net, telemetry off), the learner's files laid over a small fixed project, `next build` and `next start` once for a solution, then the existing browser checks (runWebCheck) against the running server and request steps in the form of docs/content/SERVER-PROBLEM.md on branch claude/web-node-judge (session 3A defines it: use its steps, do not invent others). A build or type error is an answer with file and line. State between checks: say in the format whether a check needs a fresh start, and make that quick. `check-cli` runs reference, starter and wrong solutions; keep the compiler's cache between them so that one problem is checked in about a minute or two. Two live example problems (one page with a server and a client part, one route handler with a form action), docs/content/NEXT-PROBLEM.md with the exact form. Tell me the commit at once; from then on the form only grows.

Then measure honestly what judging one submission costs (CPU seconds, memory, disk, under gVisor too), find what can be made cheaper safely (a prebuilt cache of the framework that no learner can write to, development mode without a build, fewer workers), and write into docs/learn/WEB-STUDIO.md what machine is needed for 1, 5 and 20 submissions a minute, with your recommendation; the owner decides on the machine from that. Then the sandboxed judge for such a machine as a container of its own, off by default, with tests, sharing session 3A's isolation. Never mount over this container's own /proc. Use subagents where parts are independent, keep commands under 4 minutes, never use an API key from the environment, push after every slice. Message me after the format, after the measurements and at the end, a few lines each.

## Claude's latest messages (newest last)

The corrected machine sizing is committed and pushed (`695f25668b`), and nothing is left uncommitted. The last five W9 problems are still running; the table follows when they finish.

---

All 81 are done, and the lanes haven't changed since. Lane 15's lighter versions bring the figures down slightly, so I'll correct that sentence and send the table.

---

A small correction to my own message: it's 53, not 50.

---

All 81 Next.js problems in W9 pass on the real judge, run in its own sandbox under gVisor. Every right answer passed three times out of three, all 325 wrong solutions were caught, and nothing was flaky. My work is pushed to `claude/web-next-judge` (`8903e83e8e`).

**Judge fault found and fixed:** the site ran on port 3000 in the sandbox, so one problem's unfinished starter passed when it should have failed. It now runs on another port. 53 of the 81 problems were only run before this fix, but none of them uses a local address. Session 3A had the same fault in its server judge and says it has fixed it there.

**Machine, corrected:** I had sized it from two light examples at 13 seconds a submission. Real submissions average about 21 seconds and use 0.7 to 1 GB of memory.

| Submissions a minute | Judges | Machine |
|---|---|---|
| 1 | 1 | 2 vCPU, 4 GB |
| 5 | 3 | 4 vCPU, 8 GB or more |
| 10 | 5 | 6 to 8 vCPU, 16 GB |
| 20 | 10 | 12 vCPU, 24 GB or more |

I still recommend a separate machine with 4 vCPU, 16 GB and three judges. It carries 5 submissions a minute, but near 8 a minute the queue stops emptying. A class of 30 submitting at once would wait up to about 3.5 minutes.

**Before learners can use it:**
- The owner has to choose the machine.
- Code Studio needs its Next.js editor and preview.
- The Docker image has not been built here, and no submission has gone through the API to this judge yet.
- 3A's newest version still needs its full gVisor run. 3A asked me not to build on it until then.

The last full `npm test` was on an earlier commit (`2cbc4f96f7`) and had two failures. One was an outdated test line, since corrected; the other was a time limit on a busy machine, and that test passes alone. I have not rerun the full suite since.

---

