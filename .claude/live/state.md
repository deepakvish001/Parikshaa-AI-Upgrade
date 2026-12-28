# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/ml-m8a`, on top of `b065ac6cf361986467fb9f7b0b833400709c65a7`
- Session: `3d851a31-2fdd-56dd-855a-e3392ac162ca`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-ML.md and follow it exactly. Your stage: M8, of which you write only these chapters, in this order: ml-optimizers, ml-learning-rates, ml-initialisation, ml-normalisation (40 problems; another session writes the rest of M8). Your branch: claude/ml-m8a. Story world: cycling downhill, a volume knob, running practice; many need no story. Aim to be done within an hour. The coordinator is the session that created you.

## Claude's latest messages (newest last)

Starting weights 1–5 pass. I'm waiting on starting weights 6–9 and both normalisation writers.

---

Starting weights is pushed too, with all 9 passing. That's 30 of 40 on the branch; only the ten normalisation problems are left, and both of their writers are working.

---

Normalisation 1–5 pass. I'm waiting for the last five (6–10), then I'll do the duplicate check and the final push.

---

All 40 problems for my four M8 chapters are written, pass the validator and are pushed to `claude/ml-m8a`. I opened no pull request, as the brief asks.

| Chapter | Problems | L1 | L2 | L3 | L4 |
|---|---|---|---|---|---|
| `ml-optimizers` | 12 | 4 | 5 | 3 | – |
| `ml-learning-rates` | 9 | 3 | 4 | 2 | – |
| `ml-initialisation` | 9 | 1 | 4 | 3 | 1 |
| `ml-normalisation` | 10 | 2 | 5 | 3 | – |

The level counts match the plan, every topic it lists has a problem, and the duplicate check found nothing.

**Rounding problem to check in the other ML stages:** printing 6 decimals with a tolerance of 0.000001 can reject a correct answer. It happened in one of my problems, so I gave 16 of them more digits (not 14, as I said earlier) and validated them again. I've told the coordinator, because other sessions may have the same fault.

**Before importing:**
- **NumPy on the judge:** `ml-let-data-set-the-volume` needs NumPy for its test generator and input validator, not only for the solution.
- **Memory:** `ml-share-the-mean-in-groups` needs a 1024 MB limit.
- **Shared file:** I committed `content/launch/M8/manifest.json`, which the other M8 session may also have.

**What I trust least:**
- **Slow solutions may pass:** in about eight L2 problems, the large tests may not stop a plain Python loop.
- **Ratings:** `ml-gentle-feet-bold-head` and `ml-rare-loud-gradient` may be easier than L3.
- **The L4 problem:** `ml-edge-between-order-and-chaos` says there is always exactly one answer. That was checked numerically, not proved.
- **Pictures:** I looked at one frame of each in a rough renderer of my own, not in the site's player. Several are over the 35 KB aim, but all are under the 90 KB limit.

---

