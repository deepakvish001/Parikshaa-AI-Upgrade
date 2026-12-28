# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/web-c`, on top of `adbd38a39defc55609f235aa099ce4878b9952fc`
- Session: `95346953-7511-5640-84aa-0137bfe2f9f9`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

You write one lane of our own Web Problems for Parikshaa: lane web-c, branch claude/web-c (create it from the checked-out branch deepakvish001/funny-planck-xvzfkp; push only there; no pull request). Your chapters: web-form-rules (7) and web-landmarks-and-meaning (6) in content/launch/W0, web-styled-forms-and-tables (6) in content/launch/W1. 19 new problems.

Read first, whole: docs/content/SESSION-BRIEF-WEB.md, then docs/content/WEB-PROBLEM.md, and your chapters' cards (levels and `cover`) in docs/content/curriculum/language-tracks.json. Follow the brief exactly: every point of `cover` gets a problem or a clear place inside one, levels as the card says, each problem looked at in the browser at 1280 and 375 px, validator PASS, English and simple Hinglish. Premium quality, in sequence, nothing small missed. Never open or recall another site's front-end challenges. Never use an API key from the environment.

Work with subagents as the brief says and aim to finish within an hour or so. Push after each chapter. At the end send me one message as the brief says, after the last validation has finished.

## Claude's latest messages (newest last)

Studio's Run and Submit now agree on every shown check in all 228 web problems from the 11 lanes. That was with Lane S's fixes, and the five problems that differed before now match.

**One check is still unsteady:** the `before` check in lane h's `web-relay-result-rise`, on one of its wrong answers. It asks whether a bar is hidden just before that bar would start to rise, so its result can change from run to run, on Submit too. The right answer passes, and a hidden check caught the wrong one both times I tried. I've told the coordinator how lane h could make it steady.

My own work is finished: the 19 problems and the comparison script `scripts/web-qa/run-shown.mjs` are pushed to `claude/web-c`. A lane that pushes changes later only needs to run that script on its own problems. Until Lane S's Studio branch is joined, it also needs `--repo` pointing at a built copy of that branch.

---

The relay check is fixed; I'll repeat it a few times to confirm. Next, I'm teaching the script to build TypeScript and React projects the way Studio does.

---

The relay check is now steady and pushed: Run and Submit agreed in all three repeats, and one Submit takes about 7.2 s.

The script now handles TypeScript and React as well. TypeScript lane a and the single lane b problem that isn't already in lane c show no differences. Lane c is running, and React lanes a to h follow by themselves. I'll send the coordinator the list when they finish.

---

The TypeScript lanes are done: all 64 problems agree between Run and Submit. React lanes a to h are running now. When they finish, I'll send the coordinator the final list.

📌 **Chat checkpoint: 🟡 Yellow**

**Goal:** Write lane web-c's 19 web problems, then check that Studio's Run gives the same result as Submit in all the web lanes.

**Decisions made:**
- The comparison script is `scripts/web-qa/run-shown.mjs`. It needs `--repo <built Studio checkout>` until Studio is joined.
- `web-relay-result-rise` uses a real 700 ms wait, not the page clock the coordinator named. I still have to tell them.

**Changed / rejected:**
- `allow-forms` in the preview frame → rejected, because Studio handles submits itself.
- `hover` steps in three checks → removed after Lane S's fix.

**Key details:** My branch is `claude/web-c`, last commit `adbd38a39`. The Studio code I'm testing with is `9175edd83`. The React branches are `claude/web-react-a` to `claude/web-react-h`.

**Done so far:**
- 19 of 19 problems pass and are pushed (7, 6 and 6 by chapter).
- 228 HTML, CSS and DOM problems: no differences.
- 64 TypeScript problems: no differences.

**Open / next steps:**
1. Finish the React run (138 problems).
2. Send any differences to the coordinator, and Studio faults to Lane S.
3. Remove the temporary Studio checkout. Then the lane is finished.

**Rules to remember:**
- Push only to `claude/web-c`, and open no pull request.
- Don't edit other lanes' problems (`web-relay-result-rise` was the one exception).
- Never use an API key from the environment, and never open another site's front-end challenges.
- Problem texts are in English and simple Hinglish.

⚠️ **Health:** The chat is long, but I haven't lost track of anything, and little work is left.

💡 This chat is getting long. Consider `/amhandoff` at the next good stopping point.

💡 The code word is off in this chat. Type `/amcodeword` and I'll start every reply with 'Yes Boss!', so you'll notice if I start losing track.

---

