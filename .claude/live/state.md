# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/ml-m0`, on top of `312c0ddf04aae490c9e3fca6f4dff6cafbb1f158`
- Session: `cd8b6597-afd6-5aa5-8dc7-f7f8ef594450`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

<agent-message from="a303c8c9eaa090d80">
ml-closest-old-answer-sheet: picture replaced, rebuilt, PASS; it no longer shows norms, dot products or the opened square.
It now shows sheets as points, the active sheet's distance row filling, the nearest marked (new 1 is a tie that goes to old 1), and a second control comparing the (n, m) table with all (n, m, d) gaps: 3,600,000 against 360,000,000 numbers at the largest test. I checked the computed numbers and English captions, but have not seen it drawn on a page.
</agent-message>

## Claude's latest messages (newest last)

`ml-random-seeds` 1 to 4 pass. Two writers are left, on the last eight problems.

---

`ml-random-seeds` is pushed, all 8 passing. The duplicate check is clean so far. Only `ml-floating-point` 6 to 9 are left, and their writer is still working on them.

---

The last four pass. I'll push them, then check whether the pictures for problems 4, 5, 6 and 9 give away what the hints should.

---

All 35 M0 problems are written, pass the validator and are pushed to `claude/ml-m0`. The duplicate check found nothing. I opened no pull request, as the brief asks, and the coordinator session has this report.

| Chapter | Problems | L0 | L1 | L2 | L3 |
|---|---|---|---|---|---|
| `ml-shapes` | 8 | 6 | 2 | – | – |
| `ml-loops-to-vectors` | 10 | 2 | 5 | 3 | – |
| `ml-floating-point` | 9 | – | 4 | 4 | 1 |
| `ml-random-seeds` | 8 | 3 | 4 | 1 | – |

The levels match the chapter cards, and every topic on the cards is the main idea of at least one problem.

**What to check**
- **Pictures:** nobody has seen them drawn, because I found no renderer for them in the repo. Only their computed numbers and captions were checked. Look first for overlapping labels in these four:
  - `ml-two-papers-tiny-boxes`
  - `ml-why-the-tables-refuse`, which also has 36 frames against the brief's aim of 8 to 24
  - `ml-canteen-coins-three-sums`
  - `ml-tiny-daily-gain-kept`
- **Possible giveaways:**
  - The slider in `ml-many-tiny-chances-one-log` lets learners find the shift that its hints teach.
  - `ml-error-that-grows-with-class` is a find-the-bug problem with `broadcasting` in its `patterns` field, so learners should not see that field before solving it.
- **Speed:** plain Python loops would probably pass `ml-attendance-energy-day-by-day` and `ml-many-tiny-chances-one-log`, because their inputs hold only about 60,000 numbers.

---

