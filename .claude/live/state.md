# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/cp-21`, on top of `928aab6f29967bd4747d09a7ad0bffafef846585`
- Session: `bb30a90a-d07c-586b-a8d6-1a6433c36a7e`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-CP.md and follow it exactly: fast (2 to 3 hours for everything), four writers at a time, top quality, hard tests. Your branch: claude/cp-21 (create it from the commit you are on if it is not checked out, and push only there). The coordinator is the session that created you.
Your share, stage S13 (Codeforces 2200-2500: real ideas, honest ratings), 57 problems: greedy-with-proof-hard (16), profile-and-plug-dp (14), dp-of-dp-and-automata (13), slope-trick-and-aliens-hard (14).
Story world: tea gardens, spice traders, honey farms, orchards.

## Claude's latest messages (newest last)

51 of 57 problems are pushed. Slope n 7 is replaced, and the two problems that linked to the old one now link to `mango-ring-path-slabs`; both pass the no-run check. Two writers are left, with three problems each: `slope-trick-and-aliens-hard` n 12–14, and `profile-and-plug-dp` n 13–14 plus `dp-of-dp-and-automata` n 13.

---

`profile-and-plug-dp` (14) and `dp-of-dp-and-automata` (13) are complete and pushed, and their level counts match the cards. That makes 54 of 57.

Only `slope-trick-and-aliens-hard` n 12–14 remains, and its writer has all three drafted. The duplicate check finds nothing in my share. The one duplicate it names is between S0 and S1, outside my folders, so I'll report it to the coordinator rather than fix it.

---

Copying the three built items into the launch folder, then validating them there in parallel.

---

All 57 problems of this S13 share are written, pass the validator and are pushed to `claude/cp-21`. The brief says not to open a pull request, so I didn't; the coordinator has the summary.

| Chapter | L3 | L4 | Ratings |
|---|---|---|---|
| `greedy-with-proof-hard` | 6 | 10 | 2200–2500 |
| `profile-and-plug-dp` | 5 | 9 | 2210–2500 |
| `dp-of-dp-and-automata` | 5 | 8 | 2200–2500 |
| `slope-trick-and-aliens-hard` | 5 | 9 | 2200–2500 |

**Replaced problem:** slope problem 7 repeated the key idea of a greedy problem, so it was rewritten as `mango-ring-path-slabs`.

**Problems to look at first:**
- **`cinnamon-dryer-equal-batches` (2500):** it may be easier than its rating for anyone who knows the theorem behind it.
- **`spice-wagon-bundles-cut-two-ways`:** its speed relies on a state count with no proven limit. The largest found was 2,321, which runs in time.
- **`mango-orchard-watchman-round` and `bee-box-walk-one-value-changes`:** these have the most intricate logic, though extra brute-force checks agree with the solutions.
- **`apple-row-cart-track`:** it shares its cost function and first step with `cinnamon-sacks-exact-carts`, but its main idea is different.

**Limits of the checks:**
- The validator's mutation check crashed or ran out of time on several hard problems. The writers used their own mutation scripts for most of those.
- Originality was judged from memory, not by searching the web.

**Duplicates:** the duplicate check finds none in this share. It does name one elsewhere: the Hinglish title "Children's Day ki toffees" is used in both S0 and S1.

---

