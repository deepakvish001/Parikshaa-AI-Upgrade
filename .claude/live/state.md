# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/ml-m4a`, on top of `94a3fe0d6aaf0859a3bcc1429a5c4d539854b836`
- Session: `8e92d97d-506c-52f9-b7e8-f140f319b59d`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-ML.md and follow it exactly. Your stage: M4, of which you write only these chapters, in this order: ml-cleaning-data, ml-making-features, ml-splitting-data, ml-finding-leakage (40 problems; another session writes the rest of M4). Your branch: claude/ml-m4a. Story world: a kirana chain, electricity meters, hostel records. Aim to be done within an hour. The coordinator is the session that created you.

## Claude's latest messages (newest last)

My own validation run over the 30 committed problems is going in the background. Splitting 6–10 and leakage 6–10 are still with their writers. When those finish, I'll check level counts, push them, run the duplicate check again and report to the coordinator.

---

Splitting data is pushed, so 35 of 40 are up. My validation run hasn't reported a result yet (no PASS lines, no failures). Leakage 6–10 is the last batch still being written.

---

All 35 pushed problems pass when I validate them myself: every wrong solution is caught and no item fails. Only leakage 6–10 is outstanding.

---

All 40 problems for the four M4 chapters are written and pushed to `claude/ml-m4a`. Every item passes when I run the validator myself, and the duplicate check finds none. I opened no pull request, as the brief says, and I've reported to the coordinator.

| Chapter | L0 | L1 | L2 | L3 |
|---|---|---|---|---|
| `ml-cleaning-data` | 3 | 5 | 2 | – |
| `ml-making-features` | 1 | 5 | 4 | – |
| `ml-splitting-data` | 1 | 4 | 4 | 1 |
| `ml-finding-leakage` | – | 2 | 5 | 3 |

The counts match the chapter cards, and every point on the cards is covered.

What I trust least:

- **Pictures:** nobody has seen them drawn, because this branch has no scene renderer. Only their data, sizes and captions were checked. Look first for crowded labels in:
  - `ml-who-sits-on-both-sides`
  - `ml-fresh-folds-many-shuffles`
  - `ml-choose-inside-judge-outside`
  - `ml-item-names-in-few-boxes`
  - `ml-column-products-up-to-degree`
- **`ml-beat-bar-without-leaky-column`:** the checker works out the true answers from a number in the input and a secret word in `gen.py` and `checker.py`. Learners must never see those two files, or they could compute the answers.
- **Speed limits at L2:** in several L2 problems a good plain Python loop still passes the time limit. For example, one takes about 3.8 s of the 6 s allowed in `ml-morning-data-check-report`. Those problems don't force learners to use NumPy.

The branch also contains `content/launch/M4/manifest.json`. The other M4 session will probably have the same file, so expect an overlap when the two are joined.

---

