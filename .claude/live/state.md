# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/web-server-cards`, on top of `bb4f5c1420c88123408ffc475f928fd67e968f15`
- Session: `29ce867c-0332-5832-aafb-91d1e4fda589`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

You write the plan that many writing sessions will follow for the second half of Parikshaa's Web Problems: 430 problems. Branch claude/web-server-cards, made from the checked-out branch claude/web-lane-studio; push only there; no pull request. Be quick: the first push of the cards within about 20 minutes, because the writers wait.

Read: docs/learn/WEB-STUDIO.md, part three (what the judge can run and see, and what it cannot: MongoDB without text search, geo, change streams, replica sets), docs/content/SESSION-BRIEF-WEB.md, docs/content/WEB-PROBLEM.md, and the web tracks W0 to W5 in docs/content/curriculum/language-tracks.json, whose form (modules, chapters, problems, levels, cover, English and Hinglish titles) you follow exactly. Then docs/content/SERVER-PROBLEM.md on branch claude/web-node-judge as soon as it is there.

Folders and counts: W6 Node.js 60; W7 Express 100; W8 MongoDB 80; W9 Next.js 80; W11 Login, testing and deploy 70 (passwords with scrypt, sessions, JWT, cookies, roles, reset links, rate limits, CSRF, CORS, common holes and how to close them; writing tests with node:test for given code, where the learner's tests must catch planted bugs and pass the right code; environment variables, health checks, graceful shutdown, logs, a Dockerfile or CI file judged by its text and rules); W12 Full-stack bugs 40 (a small finished app of several files with one or two real bugs, found from a user's report). W10 is taken.
Chapters of 5 to 12 problems, L0 to L4 with the easy ones first, in an order that never asks for something not taught before; every small topic a beginner needs to reach a job, nothing skipped: for Node modules, npm and package.json, process, paths, files, streams, buffers, events, timers, the event loop's order, errors, http by hand, CLI programs, worker threads and child processes as far as the sandbox allows; for Express routing, params, query, bodies, validation with zod, middleware order, errors, REST design, status codes, pagination, files up and down, structure with routers and layers, async errors, caching headers, versioning; for MongoDB documents, CRUD, operators, arrays, nested data, updates, indexes and reading explain, the aggregation pipeline stage by stage, modelling (embed or refer), unique and validation, transactions, performance traps, with the driver from Node; for Next.js (App Router, version 16) pages, layouts, links, server and client components, data on the server, params, loading and errors, route handlers, forms and server actions, caching and revalidation, metadata, images and fonts, middleware, auth, streaming, with checks by requests and in the browser. `cover` points as concrete as in W1.

Also: docs/content/SESSION-BRIEF-SERVER.md, short, in the manner of SESSION-BRIEF-WEB.md (how writers work, what a good server check is, second right solutions, wrong solutions people really send, no real waits, a Submit of 8 s or less on a slow server, story worlds of everyday India, never another site's challen …

## Claude's latest messages (newest last)

Seven findings, all in one lane 18 commit. Now I'll see where that commit lives, and include the autosave branches the lanes made before switching branch.

---

It's only in lane 18's autosave branch, not in its real one. Whether an ordinary fix clears it depends on how the autosave pushes.

---

Good: each autosave replaces the last one, so if lane 18 fixes the files before committing, no trace stays. Telling lane 18 now, and sending the rule to the other sixteen.

---

The rule against made-up secrets is now in the brief (`bb4f5c142` on `claude/web-server-cards`), and I sent it to lanes 01–14, 19 and 20. The coordinator had already told lanes 15–18.

**First scan:** I ran gitleaks, the same version CI uses, over all the web branches and their autosave copies. It found one problem item, `web-branch-office-settings` in lane 18, with 7 findings from a made-up SMS key.

That item is only in lane 18's autosave branch so far, not in a lane commit. I asked lane 18 to put plain words there before committing; the next autosave then replaces the old copy.

**Why it has to be caught before a commit:** CI scans the whole history, so removing a secret in a later commit doesn't clear it. If one does get into a pushed commit, I'll tell the lane and leave the fix to the coordinator.

**Clash check:** I repeated it on the same branches and found nothing new among the lanes.

I repeat the scan each time I'm woken, but nothing wakes me on a schedule. I told the coordinator to message me if it wants the scan every quarter of an hour.

---

