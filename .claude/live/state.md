# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/ml-qa-7`, on top of `29a1185ea4887a2518724a55fe7f504276b44ce6`
- Session: `0eb55c44-ac76-5b94-abeb-7119ba720d98`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

You check finished ML problems before learners see them. Read docs/learn/ML-WEB-BUILD.md and docs/content/SESSION-BRIEF-ML.md first. Work on branch claude/ml-qa-7, push often, no pull request; the coordinator is the session that created you. Your share, 83 problems and nothing else: all of content/launch/M8, from branches claude/ml-m8a (40) and claude/ml-m8b (43): merge both first (keep one manifest.json). Use five subagents at a time, each with about 12 problems.

Setup: `npm ci && npm run build`, `pip install --break-system-packages numpy==2.4.6`. The real picture player is in packages/brand. scripts/ml-qa/ on branch claude/ml-qa-2 (being pushed now; cherry-pick the commit that adds it) has a tool that draws every frame with the real player and lints it for overlaps and cuts at 360 and 720 px, and one that times a loop under the judge's memory limit.

First: `node scripts/content-tolerance.mjs --write content/launch/M8`; wherever a checker is 0.000002 the learner's texts (output_format, floating rule, statement, editorial, both languages) must say so too.

For every problem:
1. Picture: lint every frame, and look with your own eyes at the first, a middle and the last step, light and dark. Fix overlapping or cut labels, unreadable numbers, axes without a sense, a net drawn upside down (in `net`, y = 0 is the top), a caption that does not match what is drawn, a picture that gives away the solution's trick. The writers' sources are gone, so change the scene's JSON inside item.json with a small script (keep it on one line); it must still pass the guard.
2. Formulas: every one drawn properly in the real statement.
3. Slow loops: where the lesson is vectorising (L2 and up, and what the statement says), write the natural plain Python loop solution and time it. If it passes, raise the largest tests in gen.py and test_plan as far as the limits in the statement, the 900 KB input and the reference's time (a third of the limit at most) allow, and add that loop as a wrong solution with expect TLE. Where the size cannot do it, leave it.
4. Statement: read it as a learner of that level: anything missing, ambiguous, or different between English and Hinglish? Three chapters are "find the bug": nothing visible before solving (title, topics, hints 1 and 2, a rule in the statement) may name the bug, and the broken starter must fail for the reason meant. Its writer doubts ml-score-too-good-to-ship, ml-name-the-sick-curve, ml-last-class-steals-zero, ml-same-dice-every-step.
5. Memory: ml-share-the-mean-in-groups asks for 1024 MB: lower it if the reference and the natural right solutions fit in less.
Every changed item must PASS `node scripts/content-validate.mjs --unsafe-local <item.json>` again. Commit by chapter and push. At the end send_message to the coordinator in at most 6 lines: how many you looked at, how many you changed and why, what you would still not trust.

## Claude's latest messages (newest last)

All five repairs are pushed and the coordinator can take them. The check of M6 to M14 is still running.

---

All five are in the base. The last piece is those 40 M14 problems; running them now, ahead of the queue.

---

The last 40 M14 problems are clean: none would refuse a correct program over rounding, so nothing needed repair. All 1,163 ML problems have now been checked. The five with real faults are fixed, and the coordinator says all five fixes are in the base branch.

A repeat run over the final base is still going for M8 to M14, as a last confirmation. Those stages passed before, apart from the one M9 problem that is already fixed. I'll write again only if it finds something new.

---

The repeat check over the final base has finished, and it found nothing new in any of the 1,163 ML problems.

It still named two, both already dealt with:
- **M3 `ml-divisor-with-least-error`:** this run read M3 before I pushed the fix. With the fix in place, the problem passes both the rounding check and the full gate.
- **M13 `ml-robot-rehearses-at-night`:** this is the known false alarm and needs no change.

Everything is pushed to `claude/ml-qa-7`, and the coordinator says all five fixes are in the base branch. My part is finished.

---

