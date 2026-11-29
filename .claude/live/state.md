# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/learn-v2`, on top of `92d93b7f092b8e098ccb4b53c4af2122722bcfae`
- Session: `05de4f94-693a-56d0-9684-f8ed9eadf177`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

You are content lane C1 for Parikshaa's Learn launch. You write stages S0 and S1 of the DSA + competitive programming curriculum. The owner asked for all lanes to run at the same time, so this lane works on its own, beside other content lanes and the platform build.

Read first:
- CLAUDE.md
- docs/content/curriculum/FACTORY.md, which is your brief; follow it exactly
- docs/content/curriculum/DSA-CP.md and docs/content/curriculum/dsa-cp.json, for stages S0 and S1: every chapter's sections, word targets, worked examples, problem counts per level and quiz count
- the files FACTORY.md links to, for the format, two languages (F1 §3.2), dry runs (F2 §3.2), quality and originality

Your scope:
- S0 has 5 chapters and S1 has 19 chapters, 317 problems in all, in curriculum order.
- Write only under content/launch/S0/ and content/launch/S1/, plus their LOG.md files.
- Push to your branch, claude/learn-v2-content-s0s1, after every chapter.
- Never push to main or claude/learn-v2, and never force-push.

Order:
1. Do the first S0 chapter completely: lesson in both languages, its problems with every check from FACTORY §4 passing, and LOG.md. Push it.
2. Continue chapter by chapter.
3. Inside a chapter, use subagents for problems in parallel. Run the validator and builds one at a time, because the machine is small.

Quality bar:
- A learner who has never coded must be able to follow S0.
- Simple English and natural Hinglish.
- C++ and Java side by side in every lesson code block.
- Tests strong enough that wrong solutions fail.
- Everything original.

Usage rule from FACTORY §5:
- At five_hour 0.85: push, then schedule your own resume at the reset with send_later and stop.
- At seven_day 0.90: push and stop.

At the end, or whenever you stop, write a short status at the top of content/launch/S1/LOG.md:
- chapters done of the target;
- problems done of the target;
- validator result;
- anything the owner must review.

## Claude's latest messages (newest last)

