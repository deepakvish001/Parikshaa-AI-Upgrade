# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/mock-17`, on top of `28a2054bead76d7c23b156e20e17098d3c6d4698`
- Session: `75c2426a-c162-5ee8-8e3e-32627c02b3f9`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-MOCKS.md and follow it exactly: fast, all writers at once, about 30 minutes in all. Your branch: claude/mock-17 (push only there). The coordinator is the session that created you.
Your companies (8 problems): mocks-infosys.

## Claude's latest messages (newest last)

Slots 1–3 pass too. Slots 4–6 are still being written, and then I'll commit and push.

---

The slot 5 sample explanation in the editorial is muddled, so I'm rewriting it and checking the two dry-run warnings.

---

Fixing the last one: the slow solution is now caught, and the C reference's fixed arrays need to grow for the larger input.

---

All 8 Infosys-style mock problems pass validation and are pushed to `claude/mock-17` (commit `28a2054be`). As the brief says, I opened no pull request, and I sent the coordinator the report.

| Mock | Slot | Level | Problem |
|---|---|---|---|
| 1 | 1 | L1 | `footpath-slabs-uneven-step-limits` |
| 1 | 2 | L2 | `stream-stones-no-repeat-jump` |
| 1 | 3 | L3 | `fair-shows-harder-after-rest` |
| 2 | 4 | L2 | `payment-reference-neighbour-slips` |
| 2 | 5 | L2 | `tailor-orders-with-promised-ones` |
| 2 | 6 | L3 | `office-training-one-buddy-allowed` |
| 3 | 7 | L1 | `smudged-parcel-code-digit` |
| 3 | 8 | L2 | `two-parcel-bike-trip-pairs` |

On slot 5, I rewrote a muddled sample explanation. A re-run then showed that its deliberately slow solution was passing every test, so I raised the largest input to 60,000 orders. It now fails as intended and the item passes.

**What I trust least:**
- **Familiar ideas:** slot 1 is close to a classic two-pass greedy, and slot 8 to the classic pair-sum count.
- **Unreviewed text:** no person has read the Hinglish or the editorials.
- **Dry-run warnings:** slots 5 and 6 each have one that I haven't inspected.

The duplicate check found one duplicate title, "film set ka call board", between a concurrency item and a Java item. Neither is part of this work.

---

