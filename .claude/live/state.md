# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/ml-m12a`, on top of `cb50b8229d9bc819d09887ce2f7826c1fd282b3b`
- Session: `49c53aa4-4d2d-5953-936d-77f3d2ceefb6`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-ML.md and follow it exactly. Your stage: M12, of which you write only these chapters, in this order: ml-kv-cache, ml-batching-scheduling, ml-fast-decoding, ml-quantisation (40 problems; another session writes the rest of M12). Your branch: claude/ml-m12a. Story world: a ticket counter, a busy kitchen, a print shop; many need no story. All of it is simulated on the CPU with NumPy. Aim to be done within an hour. The coordinator is the session that created you.

## Claude's latest messages (newest last)

The first five fast decoding problems pass and are pushed, so 25 of 40 are done. Three writers are still running, each on problems 6–10 of batching, fast decoding or quantisation.

---

The quantisation chapter is complete and pushed. Its levels match the card (1 L1, 4 L2, 4 L3, 1 L4), and all ten topics are covered.

30 of 40 problems are now pushed. Two writers are still running, on problems 6–10 of batching and of fast decoding.

---

The batching chapter is complete and pushed. Its levels match the card (1 L1, 4 L2, 4 L3, 1 L4), and all nine topics are covered.

35 of 40 problems are now pushed. The last writer is finishing fast decoding 6–10. After that I run the duplicate check and report to the coordinator.

---

All 40 problems for this share of M12 are written, pass the validator and are pushed to `claude/ml-m12a`. It took about half an hour. I opened no pull request, as the brief asks, and I've sent the coordinator this report.

| Chapter | L1 | L2 | L3 | L4 |
|---|---|---|---|---|
| `ml-kv-cache` | 2 | 5 | 3 | – |
| `ml-batching-scheduling` | 1 | 4 | 4 | 1 |
| `ml-fast-decoding` | – | 4 | 4 | 2 |
| `ml-quantisation` | 1 | 4 | 4 | 1 |

Each chapter's levels match its card, every topic on the cards is covered, and the duplicate check found nothing.

**What I trust least**
- **Pictures:** nobody has seen them drawn, because we found nothing in the repo that renders them. We checked only their data: captions, values and sizes. Look first at the networks and trees in:
  - `ml-heads-that-share-notes`
  - `ml-shared-openings-tree`
  - `ml-cooks-by-shared-recipe`
  - `ml-best-tree-of-guesses`
  - `ml-one-reading-many-endings`
- **Slow solutions:** the large tests don't stop a plain Python loop in quantisation 2–5 and fast decoding 4–5. `ml-uneven-queue-one-step` asks for no loop over the batch, but nothing enforces it.

**When joining the branches:** `content/launch/M12/manifest.json` is on this branch too, so it may clash with the session writing the rest of M12.

---

