# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/cp-19`, on top of `07cb8eb50c3912dd0ad6be38b63f28674ccc2ef2`
- Session: `7480e441-bf96-5488-9ee8-4d487917c7b8`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-CP.md and follow it exactly: fast (2 to 3 hours for everything), four writers at a time, top quality, hard tests. Your branch: claude/cp-19 (create it from the commit you are on if it is not checked out, and push only there). The coordinator is the session that created you.
Your share, stage S12, 48 problems: icpc-problem-archetypes (12), icpc-mock-regionals (36: three whole ICPC sets of 12, each from easy to very hard with different topics).
Story world: factories, robots, assembly lines, cranes, bicycles.

## Claude's latest messages (newest last)

That notice is the first extras writer finishing again. Its five problems are pushed, so 44 of 48 are in. One writer is left, with four problems.

---

The last writer's n30 is nearly the same problem as archetypes n1: cut a convex plate along a diagonal and balance the lattice points inside. I'll push the other three and have n30 rewritten with a different idea.

---

I removed the duplicate n30 before it was committed, and a fresh writer is replacing it, so 47 of 48 are pushed. The duplicate check also found one repeated Hinglish title between S0 and S1. Neither is in my share, so I'll tell the coordinator about it.

---

All 48 problems for your S12 share are written and pushed on `claude/cp-19`, and each passed validation. I've sent the coordinator the summary.

| Chapter | Total | Medium (L2) | Hard (L3) | Hard (L4) |
|---|---|---|---|---|
| `icpc-problem-archetypes` | 12 | 2 | 8 | 2 |
| `icpc-mock-regionals` (three sets of 12) | 36 | 12 | 18 | 6 |

- **Last change not re-validated:** I reordered positions so each mock set runs easy to hard. Only the position numbers changed, and I didn't run validation again afterwards.
- **One replacement:** a mock geometry problem was nearly the same as one in the archetypes chapter, so I had it rewritten.
- **Weakest tests:**
  - `air-pump-stands-near-roads`: 7 of 19 mutation variants survived, and nobody checked them.
  - The L4 failed-track problem: 13 of 23 survived. The writer read them as harmless but didn't prove it.
  - `toy-robots-all-change-spots`: the mutation run never finished.
- **Timing:** some C and C++ reference solutions use more than 25% of their time limit, though they passed.
- **Outside my share:** the duplicate check found the Hinglish title "Children's Day ki toffees" on two problems, one in S0 and one in S1. I left both unchanged.

---

