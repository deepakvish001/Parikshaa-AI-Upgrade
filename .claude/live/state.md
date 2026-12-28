# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/ml-m11c`, on top of `8a0a3a6932a46c93a4a34c557efe29281a115c95`
- Session: `f74f892e-405b-5757-9b07-1c4ef30ecf34`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-ML.md and follow it exactly. Your stage: M11, of which you write only these chapters, in this order: ml-pretraining-data, ml-scaling-laws, ml-fine-tuning (31 problems; other sessions write the rest of M11). Your branch: claude/ml-m11c. Story world: an old newspaper archive, a training budget, a help desk; many need no story. Aim to be done within an hour. The coordinator is the session that created you.

## Claude's latest messages (newest last)

The scaling laws chapter is complete and pushed: 9 problems, and its level counts match the card (4 L2, 4 L3, 1 L4). That makes 18 of 31. Three writers are still running.

---

Pre-training data is complete and pushed: 10 problems, matching the card (2 L1, 5 L2, 3 L3). I checked the language-labelling problem because its answer key comes from the reference model. The statement gives that model in full and says so, so it's fair to learners. That makes 23 of 31, with the last eight fine-tuning problems still being written.

---

27 of 31 are pushed, and the 12 items I changed to 9 decimals pass again. The last writer has drafted fine-tuning 9 to 12. When it reports, I'll run the duplicate check and message the coordinator.

---

All 31 problems for my part of M11 pass validation and are pushed to `claude/ml-m11c`. As the brief says, I opened no pull request and left the tracker alone. The coordinator has the summary.

| Chapter | Problems | L1 | L2 | L3 | L4 |
|---|---|---|---|---|---|
| `ml-pretraining-data` | 10 | 2 | 5 | 3 | 0 |
| `ml-scaling-laws` | 9 | 0 | 4 | 4 | 1 |
| `ml-fine-tuning` | 12 | 1 | 5 | 5 | 1 |

The level counts match the chapter cards, every topic on the cards is covered, and the duplicate check found nothing.

**Fixed along the way:** 12 problems printed 6 decimals, which could reject a correct answer that falls exactly halfway in the rounding. They now print 9 decimals and pass again. `compact-example-ml.txt` still shows the 6-decimal form, so other writers may copy the problem.

**What I trust least:**
- **Pictures:** nobody has seen them drawn on a page; only their numbers and captions were checked. At least 7 are 36 to 52 KB, over the 35 KB aim but under the 90 KB limit.
- **Speed tests:** on several L2 problems a plain Python loop probably passes the large tests, so they may not force learners to vectorise. I did not time this.
- **`ml-tell-language-from-letters`:** answers are compared with the reference model's labels, not the true ones. The statement says so and gives the model in full.
- **`ml-best-small-rank-correction`:** the reference decides the rank with a rounding threshold, which was checked against exact arithmetic only on the small tests.

---

