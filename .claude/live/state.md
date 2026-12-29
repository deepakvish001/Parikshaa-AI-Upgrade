# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/proof-contest`, on top of `6d80825def5b019249691a5d291a195442aeceae`
- Session: `7023019f-b769-5e4b-822a-a93bc6237bac`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

You are lane P3 of a parallel build the owner asked for on 29 Dec 2026. Read CLAUDE.md, then docs/learn/PROOF-BUILD.md (the shared rules, "Sabke niyam", and section P3 are your whole brief), then docs/learn/CONTEST.md. Do not follow the "new session" steps of docs/HANDOFF.md: your work is only this lane.

Build P3 completely on branch claude/proof-contest (from deepakvish001/wonderful-einstein-ng2hnh). Your migration is 0127. Order: (a) the per-candidate order of problems and samples and the watermark with the staff look-up; (b) per-candidate hidden numbers where a problem has a generator, made and checked before the contest starts, never during it, and equally hard for all; (c) the two questions on one's own accepted code after the contest, on lane P2's engine (branch claude/proof-verified: P2 pushes its interface first; fetch and merge that branch when the coordinator tells you, and until then code against a small interface of your own); (d) the reviewer's page. The contest's look stays as it is, old contests are untouched, and each part is a toggle in the wizard. Scores, ranking and the appeal path must stay fair: a problem of yours never decides a case, a person does.

Done means: tests (core, store, API, console, web, an e2e spec), typecheck, build:clients and budget pass, the existing contest tests untouched and green, the load assumptions of CONTEST.md kept (2,000 candidates). Commit and push after each slice, no PR, no deploy. Write no recipe for getting round a check anywhere in the public repo. When done, or if blocked, send_message to session_01MiRzQ5zSSZKV3vcwcPxfqo with branch, commit, what was built, what you checked and what is left. Decide small questions yourself with sensible defaults and say what you chose.

## Claude's latest messages (newest last)

A good catch by the existing suite: my three audit actions had no words for the console. Adding them while the store and API suites run.

---

Core, store, console and web are green. The API suite is still running in the background, and its result will wake me for the last browser run and the hand-over.

---

The coordinator has the interim status: everything is pushed at `6d80825def`, and I've asked them not to join yet. The API suite is still running. When it finishes I'll rerun the browser spec on the final commit and send them both results.

---

The contest checks lane (P3) is finished and pushed on `claude/proof-contest` at `6d80825def`. I've told the coordinator it is ready to join. It has not been tested merged with the coordinator's current branch, and it has not run on staging.

**What was built** (migration 0127; off by default, each part its own toggle in the contest wizard):
- **Own order and page code:** each candidate sees the problems and examples in their own order, under a faint code. Staff can look up whose page a photo shows, and every look-up is logged. Letters, points, judging and the board stay the same for everyone.
- **Different hidden tests:** problems with a test generator get up to 5 extra sets, shared among candidates. They are made and checked before the lobby opens. Any other problem keeps one set for everyone, and staff see why.
- **Two questions on their own code:** candidates answer these after finishing. No score changes and no case opens.
- **Reviewer's page:** all of this is under Review → Checks, in the candidate drawer, and in a `checks.csv` download.

**Test results**
- **API:** 2,809 of 2,811 tests pass. The other 2 compare against `docs/openapi.json`, which only the coordinator regenerates.
- **Other suites:** core, store and web pass in full. The console had one failure, missing audit-log wording, which I fixed; I reran that test file, not the whole suite.
- **Browser:** the new spec and the existing contest specs pass in Chromium. The existing contest test files are untouched.
- **Load, 2,000 candidates:** the checks made no consistent difference. The slowest 5% of verdicts take about 17 s with or without them, above the 10 s target, as in the earlier recorded run.

**Before a real contest**
- Schedule contests with different hidden tests hours ahead. Each set took about 30 seconds to make here, and a problem with no set ready when the lobby opens uses one set for everyone.
- Have someone read the new privacy notice lines, especially the Hindi and Hinglish, which I wro …

---

