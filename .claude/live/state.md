# Live state at the last autosave (the time is in the autosave commit)

- Branch: `deepakvish001/funny-planck-xvzfkp`, on top of `3e2006a1506daea9bc220ecd7938ac43e360a970`
- Session: `21e8e642-3c00-5958-991c-1ded1270ff3c`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

You are lane P of the build in docs/learn/ML-WEB-BUILD.md (read it first; the owner's wishes and the shared rules are there). Work only on branch claude/ml-lane-pages, push often, open no pull request: the coordinator (the session that created you) joins the lanes. The owner wants this live within about an hour, at premium quality, so start at once and use subagents for independent parts.

Goal: three problem pages with one design. Today's "Problems" page (screen `practice`) becomes "DSA Problems" and keeps its address; new "ML Problems" (screen `ml`) and "Web Problems" (screen `web`) sit beside it in the side bar and use the same list component, not copies.
1. Data: a problem belongs to a family: `ml` when it is in a track of docs/content/curriculum/language-tracks.json with `"family": "ml"` (15 tracks, folders M0 to M14, slugs ml-m0 to ml-m14), `web` for the web tracks to come (family "web"), else `dsa`. The API's problem list, counts, topic chips, search, "any problem", company and pattern filters take the family, so each page shows and counts only its own; other places that list or draw problems for DSA (problem of the day, daily goal suggestions, My Prep's plans, POTD fill, similar problems) do not start serving ML or web problems by accident. Work out the family once, on the server, cheaply (the list is over 8,000 problems; keep it fast). Say in your last message how a new web track gets its family.
2. ML Problems page: above the list, the 15 stages in order with progress and their chapters, so a beginner sees where to start and a strong learner can jump; filters by stage, topic, level, state and kind of question if the data has it. Web Problems: the same page; while it has no problems it says so honestly and points to what exists (JavaScript problems), with no invented counts.
3. Courses and catalogue: the 15 ML tracks appear as one path "Machine Learning and AI" with 15 parts, in order, in Courses (learn-catalog-default.ts, course folders and looks), with the existing drawings or simple new ones of our own.
4. Import: `Content import (VM)` must accept folders M0 to M14 (workflow input, content-import, reproject, dupes and any place that expects S-numbers or a fixed list). Test it with a scratch folder made from docs/content/compact-example-ml.txt (`node scripts/content-compact.mjs manifest M4`, then build the file from a folder named ml-imbalance-costs); do not commit problems.
5. Names everywhere: titles, side bar, breadcrumbs, search, help text, sitemap or public pages, console settings that switch screens on (new screens need their switch and a safe default), and tests that say "Problems".
Design: docs/learn/DESIGN-SYSTEM.md and the live v7 look decide; same boxes, spacing and parts as the DSA page, light and dark, phone. Another session owns PR #209 (exam and contest pages): avoid its files (`git diff origin/main...origin/deepakvish001/magical-franklin-advuqt --stat`). Lane V owns the problem workspace's inside; lane S owns the Studio …

## Claude's latest messages (newest last)

I'll start with the build doc and the current state of the branch.

---

