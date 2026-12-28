# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/ml-m3b`, on top of `b545204c2ddd85ddbe3d2be99a029790a12dad63`
- Session: `a2a70f86-3a15-5b35-871c-4bb00870a1e7`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-ML.md and follow it exactly. Your stage: M3, of which you write only these chapters, in this order: ml-ab-testing, ml-information-theory, ml-simulation (29 problems; another session writes the rest of M3). Your branch: claude/ml-m3b. Story world: a food delivery app, radio messages, board games. Aim to be done within an hour. The coordinator is the session that created you.

## Claude's latest messages (newest last)

All ten items now print 9 decimals. Every one passed again, and the change is pushed. That makes 19 of 29 problems pushed, with A/B testing 6 to 11 and information theory 6 to 9 still being written.

---

A/B testing is complete: all 11 problems pass and are pushed, and their pictures look right. Only information theory 6 to 9 is still being written.

---

All 29 are in, and level counts match the cards. I'm fixing four small picture flaws: a `-0.000` readout, a clipped curve top, "1 dishes", and stray tick marks on the tree's branches.

---

All 29 problems in my part of M3 are written, pass the validator and are pushed to `claude/ml-m3b`. The duplicate check found none, and I opened no pull request, as the brief asks.

| Chapter | L1 | L2 | L3 | L4 | Total |
|---|---|---|---|---|---|
| `ml-ab-testing` | 3 | 5 | 3 | 0 | 11 |
| `ml-information-theory` | 3 | 4 | 2 | 0 | 9 |
| `ml-simulation` | 1 | 4 | 3 | 1 | 9 |

The level counts match the cards, and every topic the cards list is the main idea of at least one problem. I also looked at three frames of every picture in the real scene renderer, in English and the light theme only, and fixed small flaws in three of them.

**Rounding problem, for the other ML sessions too:** printing 6 decimals with a tolerance of 0.000001 can reject a correct answer through rounding alone. All my problems with decimal answers now print 7 to 9 decimals. I've told the coordinator so the other sessions can check theirs.

**What I trust least:**
- **Slow solutions:** in several L2 and L3 problems, no large test stops a plain Python loop, because the input size limit keeps the data small.
- **Picture size:** about a third of the pictures are over the 35 KB aim. The largest is about 65 KB, under the 90 KB limit.
- **Hardest to read:** `ml-one-hill-two-towns` has the heaviest statement, with two measures, a fixed grid and a tie rule.

The branch also contains `content/launch/M3/manifest.json`, which the setup command creates. The other M3 session will probably have the same file, so expect it twice when joining the branches.

---

