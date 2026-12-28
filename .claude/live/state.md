# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/web-react-e`, on top of `6214f2adaece1246649586b7a7ab11930e5597df`
- Session: `64afaa3b-5f57-5eba-9dad-16b3c7117a00`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

You write one lane of our own Web Problems for Parikshaa: React, lane web-react-e, branch claude/web-react-e (create it from the checked-out branch claude/web-lane-studio; push only there; no pull request). Your chapters, all in content/launch/W5: web-react-effects, web-react-own-hooks, as many problems as their cards say (`node scripts/content-compact.mjs card <chapter>` prints a card; a problem that exists already counts).

Read first, whole: docs/content/SESSION-BRIEF-WEB.md, docs/content/WEB-PROBLEM.md (TypeScript and React parts too), docs/learn/WEB-STUDIO.md on part two. Follow the brief exactly: every `cover` point gets a problem or a clear place inside one, levels as the card says, validator PASS, English and simple Hinglish, each page looked at in the browser at 1280 and 375 px, and the shown checks run through Studio's own run.ts as well as the judge. Judge what a user sees and does, so that every right way of writing the component passes; no console errors or React warnings in the reference. A missing clean-up or a wrong dependency must be caught by something the page shows, and an effect that is not needed at all is a lesson too. Timed checks need at least 1.5 s of room (the server is slow: 0.8 s a check); a locked button in the page that moves the clock on is better than waiting. Slugs are unique over all W folders and never tell the trick; check them against the other claude/web-* branches. Premium quality, in sequence, nothing small missed. Never open or recall another site's challenges; no stock tasks (counter, todo list, stopwatch). Never use an API key from the environment.

Work with subagents as the brief says, about an hour. Push after each chapter. At the end send me one message as the brief says, after the last validation has finished.

## Claude's latest messages (newest last)

Plan: the tanker page gets the locked page clock, the fort camera judges what is really painted, and the pump check accepts the hook under any import name.

---

Everything holds, and the page still looks good with the clock. Now the final validation in parallel, then the push.

---

The tanker statement grew past the 220-word limit, so I'll trim it, which only changes text.

---

The coordinating session asked for three repairs. All three are done, pass validation and are pushed to `claude/web-react-e`.

- **`web-terrace-pump-switches`:** importing `useSwitch` under another name now passes. A pump that keeps its own copy of the state is still caught.
- **`web-fort-map-name-tag`:** the page's camera now judges what is really painted. Solutions that correct the tag just before the paint, with a ResizeObserver or an animation frame, now pass. The mistake of correcting it after the paint still failed all 7 checks in each of 4 runs.
- **`web-tanker-ward-list`:** the page now has a locked clock with "1 second later" and "10 seconds later" buttons instead of real waiting. The result no longer depends on server speed, so a wrong answer can't slip through on a slow one. Its 6 checks take about 3 to 3.5 seconds here; I have not timed them on the real server setup. I also shortened its statement in both languages to stay within the word limit.

I've sent the coordinating session a short report.

---

