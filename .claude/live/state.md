# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/ml-m8b`, on top of `26430afc42fd6a17da7a20ea6fcbd407b5efe4f7`
- Session: `709128ef-9d95-5a9f-a987-543b710a97ea`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-ML.md and follow it exactly. Your stage: M8, of which you write only these chapters, in this order: ml-regularising-networks, ml-debug-shapes, ml-debug-training, ml-debug-curves (43 problems; another session writes the rest of M8). Your branch: claude/ml-m8b. Story world: a junior engineer's code review, a lab that trains small models. In the three "find the bug" chapters the starter holds a real, runnable but broken program; the statement tells the symptom a learner would see, never the cause; the tests fail the broken starter and pass only a true fix. Aim to be done within an hour. The coordinator is the session that created you.

## Claude's latest messages (newest last)

39 of the 43 problems are pushed. While C3 finishes, I'll run the duplicate check and run every starter against its samples myself.

---

There are no duplicates, and no starter crashes. Two of them are right on one sample, but both fail the other, so the bug always shows. C3's four problems are the last ones left.

---

C3 is done. Here's the final independent check of its four, then the push.

---

All 43 problems are written, pass the validator, and are pushed to `claude/ml-m8b`. I opened no pull request, because the brief says not to. I've sent the coordinator a report.

| Chapter | Problems | L1 | L2 | L3 | L4 |
|---|---|---|---|---|---|
| `ml-regularising-networks` | 8 | 2 | 5 | 1 | – |
| `ml-debug-shapes` | 10 | 3 | 5 | 2 | – |
| `ml-debug-training` | 12 | 2 | 6 | 4 | – |
| `ml-debug-curves` | 13 | – | 4 | 6 | 3 |

- **Coverage:** the levels match the chapter cards, every point on the cards is covered, and the duplicate check is clean.
- **Find-the-bug starters:** all 35 are real programs that run without crashing. Each gives a wrong answer on at least one sample, and the tests reject them all.
- **Rounding fault fixed:** printing 6 decimals with a tolerance of 0.000001 can fail a right answer through rounding alone. All real-number answers here now print 8 decimals. Other stages may have the same fault, and I told the coordinator.

**Least certain:**
- **Pictures:** nobody has looked at them on screen, only at their data. About eight are over the 35 KB aim; the largest is 63 KB, under the 90 KB limit.
- **Slow solutions:** in many L2 and harder problems, the large tests don't stop a plain Python loop. `ml-one-row-bends-the-line` may also accept a fast refit for every row; that wasn't tested.
- **Hints in the statement:** in a few find-the-bug problems, the full rules come close to naming the cause. `ml-score-too-good-to-ship` and `ml-name-the-sick-curve` are the clearest cases.

The other M8 session has its own copy of `M8/manifest.json`, so expect a conflict there when the branches are joined.

---

