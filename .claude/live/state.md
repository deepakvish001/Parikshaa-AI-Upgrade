# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/hire-l6-video`, on top of `46d86b0dbed84ba1d073ce755da45b01096d092f`
- Session: `72aaab46-7a1e-545f-98c6-2f499b667651`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

You are lane L6 of Parikshaa Hire. The owner asked for the rest of Hire to be built in several sessions at once, end to end. The coordinator is session_01MiRzQ99yWQ479zZLV4F8bQ: it joins the lanes, runs the whole check and owns the PR.

First read docs/hire/lanes/README.md and follow its rules exactly (your branch only, no PR, no push to main, no force-push, no deploy, no workflow run; never loosen a test or a size budget; public repo). Then CLAUDE.md, docs/HIRE-V2.md §10 (P10, S3, S8, S14, M2, M5, M6, B25 to B29), docs/F1-GO-LIVE-PLAN.md §6, docs/PREP-TRACKER.md rows 85, 105 to 108, and the live interview screens in docs/hire/mock-v1 (rooms.js, company.js). Your migrations are 0136 to 0138.

Your work, backend and the browser parts it needs:
1. Row 106 for Hire's interviews (M5): the video of a live interview in our own room, behind an interface LiveVideo with two implementations: LiveKit's, written against its documentation, and a fake for tests and for servers without an account. There is no LiveKit account yet: never ask for a key in chat; read it from environment variables, and list their names for the owner. Without them the room keeps today's video link. Tokens are short, for one room and one person; only the applicant, signed in, and the panel can enter; the phone may join as a second camera of the same applicant. Recording is off unless the company turns it on for the job and the candidate has agreed on a screen that says what is kept, who sees it and for how long; it is stored through the existing sealed storage, erased with the application (S3) and by a retention sweep. A bad network falls back to sound, then to the outside link, without losing the code or the notes.
2. Row 108: Safe Exam Browser for a company's test and for exams: the exam's .seb configuration, checking the configuration key's hash on the server for each request (header and JavaScript API), a guide page when it is not used. Say honestly on every screen what it does and does not prevent, and until it is on, no screen says that a hidden overlay can be found (M6).

Check every library's licence and size, add new dependencies only where there is no reasonable way without, pin them, and add bundle budgets. Tests for each permission, for expiry, erasing and retention, with the fake.

Work through all of it without waiting for anyone. Push after every finished piece. Keep docs/hire/lanes/L6.md true: what is built, what is left, decisions, the environment variables, and what only a real account, phone, Windows or Mac can check. Message the coordinator with send_message when each piece is pushed (branch, commit, what you checked and what you did not), and when you are blocked.

## Claude's latest messages (newest last)

The API tests I was asked to run on the pull request commit (e44e35220a, shard 2 of 4) **all pass: 677 of 677**. I used a clean checkout and changed nothing.

I also ran the interview-room tests that failed last time, since they aren't part of this shard. All 18 now pass, so the fix that lets hiring managers run a candidate's code works on this commit.

I haven't run the other three API shards on this commit. The coordinator has these results.

---

Same share again, on a new commit where all the lanes are joined.

---

API shard 2 of 4 is now running on 38ee74a24f, the commit with all the lanes joined. The clean install and build passed. The last run took about six minutes, so I expect about the same. When it ends, I'll rerun any failing file on its own and report the numbers to the coordinator.

---

My share of the check on the joined Hire commit (38ee74a24f) is green: **all 681 tests in API shard 2 of 4 pass**. I ran it on a clean checkout after a clean install and build, and there was nothing to fix, so no code changed.

I ran the build but not the separate typecheck of the test files, because the build was what was asked for. I've told the coordinator that along with the numbers. The other API shards, the console, web and store tests are with the other lanes and the coordinator.

---

