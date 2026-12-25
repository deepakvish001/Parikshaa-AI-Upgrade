# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/mock-11`, on top of `9e530f7834af2aaea0d37355569e5bb1ad7cd2b1`
- Session: `931501d6-ce2a-5d2b-b0e7-3141aa52ccfc`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-MOCKS.md and follow it exactly: fast, all writers at once, about 30 minutes in all. Your branch: claude/mock-11 (push only there). The coordinator is the session that created you.
Your companies (8 problems): mocks-walmart.

## Claude's latest messages (newest last)

Slots 4 and 5 are reported as passing, and I'm still waiting on the writers for slots 1–3 and 6–8.

---

Slots 1–3 are also reported as passing, so only slots 6–8 are still being written.

---

The one duplicate title the check found is between two existing Concurrency and Java items, not mine. Committing and pushing.

---

All 8 Walmart mock problems are written and pushed to `claude/mock-11` (commit `9e530f783`), with no pull request. The writers report that all 8 pass validation; I didn't re-run it myself.

| Slot | Problem | Tests |
|---|---|---|
| 1 | `return-cartons-two-supplier-pairs` | 42 |
| 2 | `shortest-belt-stretch-for-audit` | 42 |
| 3 | `offer-days-with-one-waiver` | 42 |
| 4 | `price-promise-refund-chain` | 42 |
| 5 | `cheapest-permit-set-for-shops` | 51 |
| 6 | `rider-pickup-line-bunch-limit` | 42 |
| 7 | `packing-desks-that-slow-down` | 42 |
| 8 | `van-round-on-the-road-tree` | 50 |

**Weak spots**
- Slots 3 and 8 are built on fairly well-known ideas, so they may be easier than their ratings or mock position suggest.
- Slot 5's C reference takes 371 ms of a 1000 ms limit, above the validator's warning line.
- Some editorials and a few other C/C++ tests also drew validator warnings, on length and speed.
- The Hinglish for slots 6–8 wasn't separately proofread.

**For the coordinator**
- `content/launch/COMPANIES/walmart` has no `manifest.json`, so the dry runs used a temporary copy with a borrowed one.
- The duplicate check found one title clash, "Film set ka call board", between existing Concurrency and Java items. None involve the new problems.

I sent the coordinator a short version of this.

---

