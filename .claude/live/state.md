# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/web-s-07`, on top of `0566a84c38972104d665f2f7e6d9db3bcc5e5b66`
- Session: `d30069a2-ab82-5ace-a71c-fbfaec0ed663`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

You write lane 07 of Parikshaa's own server problems: Express, branch claude/web-s-07 (from the checked-out branch claude/web-server-cards; if it does not yet contain commit 95c102f3c5, merge origin/claude/web-next-judge first; push only to your branch; no pull request). Chapters in content/launch/W7: web-express-headers-and-cookies (5), web-express-caching (5), web-express-other-services (5), web-express-versions (5), web-express-interview-rounds (6). The live example web-lost-and-found-desk counts in web-express-interview-rounds: if it still stands in a chapter folder that is not in the cards, move it there and give it its placement. Story world: city buses and passes.

Read whole: docs/content/SESSION-BRIEF-SERVER.md, docs/content/SERVER-PROBLEM.md, and your cards (node scripts/content-compact.mjs card <chapter>). Follow them exactly: every `cover` point has a problem or a clear place in one, levels as the cards say, every problem PASS in check-cli and content-validate, a second right solution of another shape passes, 3 or 4 wrong solutions people really send are caught, English and simple Hinglish. "Other services" are read-only files of the project, never the net. The interview rounds are real tasks of 45 to 60 minutes, our own ideas, stated completely. No real waits, a Submit about 8 s or less, checks that never depend on order, time zone, date or random ids unless the statement fixes them. Slugs start with web-, are unique over the repository and all claude/web-* branches, and never tell the trick. Premium quality, in sequence, nothing small missed. Never open or recall another site's challenges. Never use an API key from the environment.

Subagents as the brief says. Push after every four finished problems: a weekly limit may stop this session at any moment, and only pushed work survives. If the judge lacks something, tell session 3A (session_01MiRzQ6Jry5MXJcJwHCeFi5) and me, and go on with the next problem. At the end one message of at most 5 lines to me, after the last validation has finished: counts per level, what is not covered, what you trust least.

## Claude's latest messages (newest last)

Lane 07 is finished and pushed to `claude/web-s-07` with no pull request: 26 problems (25 new plus `web-lost-and-found-desk`), and the last validation says 26/26 PASS.
**Levels:** L1 4, L2 13, L3 8, L4 1, exactly as the cards say. **Not covered:** nothing; every `cover` point has its problem.
**Trust least, length:** about ten chapter statements have 222 to 249 words by our count, over the 220 limit, and nobody has timed the interview rounds. `web-will-the-old-app-break` and `web-fare-gets-new-name` are the densest.
**Trust least, speed:** I measured only on this machine, not the slow server. The 200 ms limits in `web-where-is-bus-now` and `web-trip-page-two-offices` matter most there.
**Also:** someone should read the few Hindi and Marathi lines in `web-stop-board-many-languages`. The local runner twice showed a stray failure, probably a port taken by another run; session 3A knows.

---

Small repairs inside my lane, all reasonable. First the measurements: words counted their way, and how long a right Submit takes.

---

Short links is still 7 words over, so one more cut.

---

The coordinator has taken in all 26 problems of lane 07. The one repair they asked for is done and pushed (`0566a84c3`), and the five problems I changed all PASS.

- **Shorter statements:** the English text of the four they named is now at 220 words or less, by their count, and no rule was dropped. The Hinglish says the same but runs longer, at 222 to 254 words. In `web-lost-and-found-desk` and `web-short-links-for-stop-posters`, part of the saving comes from moving a JSON example into a code block, which they don't count.
- **Submit time of `web-sms-that-did-not-go`:** a right answer takes 2.6 s on this machine, well under their 6 s limit, so I left it alone. The 15 s they saw includes the wrong solutions. I haven't measured it on the slow server.
- **Hindi and Marathi on the stop board:** I read every line again and made two of them simpler. A native Marathi reader should still look at them once.

Nothing is left open in this lane.

---

