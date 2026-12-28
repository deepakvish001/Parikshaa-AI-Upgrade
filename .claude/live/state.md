# Live state at the last autosave (the time is in the autosave commit)

- Branch: `deepakvish001/funny-planck-xvzfkp`, on top of `3e2006a1506daea9bc220ecd7938ac43e360a970`
- Session: `b26462a3-ab57-5879-ad07-4df5d16e4512`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

You are lane V of the build in docs/learn/ML-WEB-BUILD.md (read it first; the owner's wishes and the shared rules are there). Work only on branch claude/ml-lane-scene, push often, open no pull request: the coordinator (the session that created you) joins the lanes. The owner wants this live within about an hour, at premium quality, so start at once and use subagents for independent parts.

Goal: every ML problem has an interactive picture under its statement. The doc format exists: packages/core/src/scene.ts (`parikshaa.visual/scene@1`, guardScene), made by docs/content/tools/scene_kit.py through scripts/content-compact.mjs, stored in an item's `visuals` as {id:"scene", kind:"scene", alt, data}; docs/content/compact-example-ml.txt is a whole problem (build it into a scratch folder with `node scripts/content-compact.mjs build <folder named ml-imbalance-costs> --out <dir>`). About 1,160 problems are being written to that format right now, so do not change what the format accepts except to accept more; tell the coordinator if you must.

Build:
1. Serving: publish the scene with the problem as other visuals are (content-publish.ts, content-visuals.ts, content-view.ts, learner visuals route, store: `content_visuals`), open with the statement (never behind the editorial's lock), captions and alt in English and Hinglish, taken down by staff like any other. The import of a folder (content-import) must do it without another step. Add a migration only if a stored kind forces it (Learn numbers 0097 to 0114; check which are free on main).
2. The player: a new lazily loaded chunk in packages/brand (as dryrun is), drawn as SVG and HTML from our own tokens, light and dark: the four panels (plot with every mark, cells with heat and tones, bars, net), up to two controls (slider with its value, or choice buttons), Play and pause, a step slider, next and back, reset, live readouts, the caption, tweened moves between frames where marks match, none under prefers-reduced-motion, keyboard use, 44 px touch targets, works at 360 px wide, a "Show as a table" text view of the frame for screen readers, tones never by colour alone. It must look premium and be ours: docs/learn/DESIGN-SYSTEM.md is the design's source of truth. The owner's screenshots of another site showed only the arrangement (a boxed, foldable "Visualization" between the statement and the examples, controls at its top right, Play and a slider at its foot with a short hint): do not copy that site's colours, words, drawings or name.
3. In the problem workspace put it between the statement and the examples, open at first, foldable, and remembered.
4. Maths in a problem: the statement, constraints, hints, editorial and their Hinglish draw $...$ and $$...$$ with the approach of packages/web/src/learn/maths.tsx, extended to the commands listed in docs/content/SESSION-BRIEF-ML.md ("Formulas") and what NumPy problems need (hats, bars, \mathbb, \top, \partial, \nabla, \odot, \|, \left \right, \begin{bmatrix}); proble …

## Claude's latest messages (newest last)

