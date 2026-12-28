# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/ml-m11b`, on top of `e979b90f6914ebfdf57543d67393bc5c6ef8053b`
- Session: `e1d544da-c420-59d5-9cd2-114d76b3de52`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-ML.md and follow it exactly. Your stage: M11, of which you write only these chapters, in this order: ml-attention-variants, ml-sampling-text, ml-moe-state-space (31 problems; other sessions write the rest of M11). Your branch: claude/ml-m11b. Story world: a hostel canteen's counters, a word game, a team of tutors; many need no story. Aim to be done within an hour. The coordinator is the session that created you.

## Claude's latest messages (newest last)

All 11 attention problems are pushed. While the last writer works, I'll run the duplicate check.

---

Both finished chapters match their cards and the check named no duplicates. The last five problems are still being written.

---

Now a final validation of all 31 in two parallel halves, along with the duplicate check and the push.

---

All 31 problems are written and pushed to `claude/ml-m11b`. Every one says PASS in a final run over the whole set, and the duplicate check named nothing. As the brief asks, I opened no pull request.

| Chapter | Problems | Levels |
|---|---|---|
| `ml-attention-variants` | 11 | L2 4, L3 5, L4 2 |
| `ml-sampling-text` | 10 | L1 4, L2 4, L3 2 |
| `ml-moe-state-space` | 10 | L2 3, L3 5, L4 2 |

The level counts match the chapter cards, and every point on the cards is the main idea of at least one problem.

**What I trust least:**
- **Pictures:** nobody has seen one drawn, because this branch has no renderer for them. They pass the format check, and the writers read captions and numbers as text (a sample for some problems). Look for overlapping labels first in `ml-shortlist-then-share-cut`, `ml-few-best-sentences-alive`, `ml-every-tutor-equal-load` and `ml-trace-blame-through-memory`.
- **Memory limits:** `ml-block-rows-chosen-blocks` and `ml-small-latent-instead-of-keys` have a 224 MB limit. The second one's reference failed at 160 MB here, so try both on the real judge.
- **Slow solutions that may still pass:** a row-by-row loop may get through `ml-look-back-few-tokens`, `ml-skip-steps-who-is-heard`, `ml-running-totals-attention` and `ml-how-fast-to-forget`. In the first three, the large tests do stop solutions that build the full table.

I have sent the coordinator session this same summary.

---

