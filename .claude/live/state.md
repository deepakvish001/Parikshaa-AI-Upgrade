# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/cp-20`, on top of `6de9cce75aa8bf3a1eae74644400574972523b4e`
- Session: `d30db77c-3203-53f7-bf63-e9f3f7573a3a`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-CP.md and follow it exactly: fast (2 to 3 hours for everything), four writers at a time, top quality, hard tests. Your branch: claude/cp-20 (create it from the commit you are on if it is not checked out, and push only there). The coordinator is the session that created you.
Your share, stage S13 (Codeforces 2200-2500: real ideas, honest ratings), 54 problems: invariants-and-extremal-hard (20), constructive-hard (22), games-and-interactive-hard (12).
Story world: chess clubs, puzzles, toy makers, magicians.

## Claude's latest messages (newest last)

All problems in the invariants chapter are now written. I'm validating the last six (15–20) and will push them if they pass. Two writers are still on constructive 14–22.

---

Constructive 14–18 pass and are pushed, so 44 of 54 are done. Invariants 15–20 are still being validated, and the last writer is on constructive 19–22.

---

The invariants chapter is complete and pushed: all 20 problems pass, with 8 at L3 and 12 at L4, as the card asks. That makes 50 of 54 done.

Only constructive 19–22 is left. All four are built, and their writer is still working on them. Once they pass, I'll run the duplicate check and report to the coordinator.

---

All 54 problems of my S13 share are finished and pushed to `claude/cp-20`. Every one passes the content validator, and their visual dry runs build. I've sent the coordinator this report; as the brief asks, I opened no pull request.

| Chapter | L3 | L4 | Total |
|---|---|---|---|
| `invariants-and-extremal-hard` | 8 | 12 | 20 |
| `constructive-hard` | 9 | 13 | 22 |
| `games-and-interactive-hard` | 5 | 7 | 12 |

Ratings run from 2200 to 2500 in each chapter, and the level counts match the chapter cards.

**Not fully proven:** these three rest on computer checks.
- **`magician-turns-k-cards`:** the rules for which card rows can be reached were fully searched only up to 9 cards, plus one case of 12 cards.
- **`club-friend-tree-exactly-k-rounds`:** it isn't proven that a small enough tree exists for every K, so the statement promises one only for the K values in the tests.
- **`pawn-row-with-k-mirror-words`:** the small exceptions were checked by computer up to length 300.

**Least original:**
- **`first-pawn-near-every-circle`:** it uses the same base game as AtCoder AGC 014 D, but asks a different question.
- **`puzzle-kit-weight-times-price`:** it extends a classic convex hull idea.

**Mutation testing:** this was run on only a few items, as the brief asks. The official run on `magician-turns-k-cards` timed out. On `even-walks-road-lamps` it caught 11 of 19 mutants, and the writer judged the other eight harmless.

**Duplicate check:** nothing in S13 is flagged. The check still fails on an older pair outside my share: `childrens-day-toffee-share` (S0) and `equal-share-and-left` (S1) have the same title.

---

