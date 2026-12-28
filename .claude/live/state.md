# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/web-s-20`, on top of `eef5d8be8da20728a6171fabc0803e6b05bd6c6d`
- Session: `40e3c73a-5d13-562a-87c6-adbe4ec60e61`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

You write lane 20 of Parikshaa's own server problems: full-stack bugs, branch claude/web-s-20 (from the checked-out branch claude/web-server-cards; merge origin/claude/web-next-judge if commit 95c102f3c5 is missing, and origin/claude/web-mongo-server; push only to your branch; no pull request). Chapters in content/launch/W12: web-bugs-who-may-see (7), web-bugs-slow-and-falling (6), web-bugs-interview-rounds (7). Story worlds: a gas agency, a homestay, a temple trust's kitchen.

Read whole: docs/content/SESSION-BRIEF-SERVER.md, docs/content/SERVER-PROBLEM.md, packages/mongo-lite/README.md, and your cards (node scripts/content-compact.mjs card <chapter>). Each problem is a small finished app of several files (page or client, Express, data or database) with one or two real bugs, told as a user's report, never naming the place or the cause. Session 3A (claude/web-node-judge) is joining the database to check-cli right now and says whether pages of the running server can be checked in a browser: begin with problems that need neither, look for its commit every few minutes and merge it; push nothing that has not said PASS. Follow the cards exactly: every `cover` point has a problem or a clear place in one, levels as the cards say, a second right repair of another shape passes, 3 or 4 half repairs people really send are caught, the parts that worked still work, English and simple Hinglish. "Who may see" is always the repair of our own toy app. "Slow" is judged by trips to the database or calls counted by the project, never by the clock. The interview rounds are real tasks of 45 to 60 minutes, our own ideas. No real waits, a Submit about 8 s or less, checks that never depend on order, time zone, date or ids unless the statement fixes them. Slugs, titles, hints 1 and 2, topics and file names never tell the bug; slugs start with web- and are unique over the repository and all claude/web-* branches. Premium quality, in sequence, nothing small missed. Never open or recall another site's challenges. Never use an API key from the environment.

Subagents as the brief says. Push after every four finished problems: a weekly limit may stop this session at any moment, and only pushed work survives. If the judge lacks something, tell 3A (session_01MiRzQ6Jry5MXJcJwHCeFi5) and me, and go on with the next problem. At the end merge the newest claude/web-mongo-server, validate everything once more, then send me one message of at most 5 lines: counts per level, what is not covered, what you trust least.

## Claude's latest messages (newest last)

The hall is still the heaviest, and part of that is its start-up: it repairs the sittings one after another. The reference can do them side by side.

---

Estimated from 3A's figures, all four now land at about 5 to 7 s. Next come the other right repairs, real MongoDB again, and validation.

---

3A ran all 20 problems in the real sandbox: every answer is judged correctly there, but a right Submit took over 8 s in four of them. I've shortened those four and pushed them (`eef5d8be8d`).

| Problem | 3A measured | My estimate now | What changed |
|---|---|---|---|
| `web-homestay-advance-lost` | 11.6 s | about 6 s | 5 checks instead of 7, one restart instead of four |
| `web-prasad-stock-tests` | 11.5 s | 5 to 6.5 s | 10 program runs instead of 16, and lighter broken apps |
| `web-bhandara-hall-overfull` | 9.1 s | about 6.7 s | no restart, fewer requests, shorter simulated database delay |
| `web-gas-counter-by-noon` | 8.2 s | about 6.6 s | 5 checks instead of 6 |

The estimates are not sandbox measurements: I timed the problems here and scaled by 3A's figures. I've asked 3A to time them again.

All four say PASS, every wrong solution is still caught, and the other right repairs still pass. No check gives a different verdict on real MongoDB, and the secret scan finds nothing.

**What is no longer checked:**
- **`web-prasad-stock-tests`:** we no longer test whether the learner's tests catch an app that accepts 0 kg or keeps an empty batch. Our own tests still hold both rules on the learner's app.
- **`web-bhandara-hall-overfull`:** what happens after a restart.
- **`web-homestay-advance-lost`:** a second restart in a row.

**One risk:** the shorter database delay in the hall problem could let a wrong solution slip through in the sandbox. Here, all 28 runs judged every solution correctly, and I've asked 3A to watch for it.

---

3A has timed the four shortened problems in the real sandbox. Three now have a middle time under 8 s, and `web-bhandara-hall-overfull` sits right at the mark. They came out slower than my estimate of 5 to 7 s.

| Problem | Before | Now (middle of 3 runs) |
|---|---|---|
| `web-prasad-stock-tests` | 11.5 s | 5.5 s |
| `web-homestay-advance-lost` | 11.6 s | 7.5 s |
| `web-gas-counter-by-noon` | 8.2 s | 7.9 s |
| `web-bhandara-hall-overfull` | 9.1 s | 7.6 to 8.4 s over six measurements, single runs up to 9.2 s |

All right answers passed and every wrong solution was caught. The hall problem's two wrong solutions that depend on simultaneous requests were caught 6 of 6 times, so the shorter database delay let neither through.

I changed nothing this time. 3A would leave the hall problem as it is, and I agree: it already has the fewest checks a problem may have, and cutting more would drop a rule. If you want it lower, tell me.

Nothing else is open in lane 20: all 20 problems are pushed at `eef5d8be8d`.

---

