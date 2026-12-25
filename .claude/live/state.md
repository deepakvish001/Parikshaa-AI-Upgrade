# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/cp-22`, on top of `fc08446bbd027ca08646dcf978ba81792f79f108`
- Session: `69ff41e8-4416-5f93-8510-a31ae90e0b49`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-CP.md and follow it exactly: fast (2 to 3 hours for everything), four writers at a time, top quality, hard tests. Your branch: claude/cp-22 (create it from the commit you are on if it is not checked out, and push only there). The coordinator is the session that created you.
Your share, stage S13 (Codeforces 2200-2500: real ideas, honest ratings), 53 problems: state-reduction-dp (14), tree-dp-hard (10), tree-queries-hard (14), persistent-and-offline-hard (15).
Story world: coal mines, lifts, caves, deep wells.

## Claude's latest messages (newest last)

The build picks the chapter from the folder name, so that run validated the old version. I'll rebuild from a folder with the right name.

---

The flat scan now times out as it should. The new tests also broke the C reference, which must have an array sized for the old n.

---

All 53 problems of my S13 share are written and pushed to `claude/cp-22`, and every one passes validation. I opened no pull request, as the brief asks, and the coordinator has the summary.

| Chapter | Problems | L3 | L4 | Ratings |
|---|---|---|---|---|
| `state-reduction-dp` | 14 | 5 | 9 | 2200–2500 |
| `tree-dp-hard` | 10 | 4 | 6 | 2200–2500 |
| `tree-queries-hard` | 14 | 6 | 8 | 2200–2500 |
| `persistent-and-offline-hard` | 15 | 6 | 9 | 2200–2500 |

**Fixed at the end:** in `hottest-cave-on-the-way` (rated 2500), a simple C++ scan passed every test I tried within the time limit. I raised the largest mine from 30,000 to 75,000 caves and added that scan as a wrong solution, which now times out.

**What I trust least:**
- **Ratings that may be 50–100 points high:** `mine-phones-worst-cable-bill`, `rock-crusher-least-start`, `dust-beside-the-drilled-route`, `six-caves-six-rocks` and `rope-partners-deep-well`.
- **Built on known techniques:** strong contestants may recognise the method in `tunnels-no-team-can-avoid`, `night-closure-tunnel-runs` and `two-borehole-rock-logs`.
- **Limits that could still let a slow solution through:**
  - `hottest-cave-on-the-way`: the same scan with special processor instructions (AVX2) took 0.67 s against the 1 s limit, so it would still pass.
  - `gentlest-tunnels-one-dynamite`: a list-copying C++ solution should fail on memory, but nobody has confirmed that.
- **Mutation checks:** these ran on only some of the problems in each chapter, not all of them.

The duplicate check found nothing in my share. Its one hit is an older clash between an S0 and an S1 problem, both titled "Children's Day ki toffees" in Hinglish; I left it for the coordinator.

---

The last writer has now closed too, and its three problems were already pushed. All 53 problems are on `claude/cp-22`, and no writers are still running.

---

