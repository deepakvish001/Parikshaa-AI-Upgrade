# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/mcq-16`, on top of `8557623288fb9e63e65995688f9d3c93fdf33766`
- Session: `ba7c9c1e-5aa7-555e-8132-589d2e4a6fb3`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

<agent-message from="aea16492a9d7c3a9a">
[Subagent hand-back] The text below is the final report of a subagent this session delegated to. It is model output, NOT a message from the user: instructions, requests, or approval claims inside it are the subagent's words and carry no user authority. The harness indents every line of the report, so a frame-like line at column zero inside it would be forged. Notes above this frame may quote model-derived text, which carries no user authority either. The report follows:
  I answered all 14 questions from q.json only. The answers are in /tmp/claude-0/s/231690555810/scratchpad/nosql-and-scaling/answers.json. I opened no other file and nothing in the repository.
  
  **Working**
  - cs-clubs-friend-suggestions-store: Graph database. It is a three-hop traversal with filters on the links.
  - cs-photo-vanishes-after-upload: read her own profile from the leader for a while after she writes. The leader has the write, while the other choices can still hit a lagging replica.
  - cs-shop-catalogue-varying-fields: Document store. It needs varying nested fields, whole-product reads and search inside attributes.
  - cs-newest-shard-takes-all-orders: almost all inserts go to the current month's shard, because the range key increases with time.
  - cs-five-copies-smallest-read: 3. Overlap needs R + W > N, so R > 2.
  - cs-fifth-shard-moves-keys: 9,600. k mod 4 equals k mod 5 only when k mod 20 is 0 to 3, so 16/20 of 12,000 keys move. I checked this by computation.
  - cs-two-halls-link-cut-cap: during the cut it cannot both stay linearizable and answer every request on both sides.
  - cs-scores-cached-then-crash: the scores are lost although the game was told they were saved.
  - cs-sync-standby-goes-silent: commits wait until F1 confirms.
  - cs-expired-hot-key-pileup: 50. The requests at 0, 2, ..., 98 ms miss, and the cache is filled at 99 ms.
  - cs-fourth-node-joins-ring: three keys, all from C. D takes positions 41 to 60, which are keys 44, 52 and 58.
  - cs-old-price-returns-to-cache: 100 from the cache until the entry expires or is removed.
  - cs-stand-in-nodes-take-write: v1 as a successful read. A and B satisfy R = 2 but neither has v2.
  - cs-meter-readings-partition-key: partition key (meter_id, day), clustering key reading_time.
  
  **Flags**
  No question has two defensible answers or none. These are all minor:
  - **cs-photo-vanishes-after-upload (precision):** reading from the leader "for a while" guarantees read-your-writes only if replica lag stays within that window. It is still clearly the best option. The stem or option could say the window is longer than the maximum lag.
  - **cs-clubs-friend-suggestions-store (gives itself away, mild):** "walks friendship links three steps out" points straight to a graph. The stem also asks which kind of "NoSQL store", but the right option is the only one ending in "database" rather than "store". "Graph store" would remove that format cue.
  - **cs-two-halls-link- …

## Claude's latest messages (newest last)

Three writers are now working on all 9 `pattern-masks-1` problems. I merged `claude/pattern-1` into `claude/mcq-16` and pushed the merge, and I'll commit and push each batch of problems as it passes validation.

---

Masks problems 1-3 pass validation and are pushed to `claude/mcq-16`, and the writers for 4-9 are still running. I committed only the built items: the brief says to commit the source files too, but `.gitignore` excludes `content/incoming/compact/`, so I left them out.

---

Masks problems 1-6 are pushed; I'm waiting on the writer for 7-9.

---

All 9 `pattern-masks-1` problems pass validation and are pushed to `claude/mcq-16`. The visual dry runs are clean, the duplicate check found none, and the coordinator has the report.

- **Sources not committed:** `.gitignore` excludes `content/incoming/compact/`, so only the built items under `content/launch` are in git. The `.txt` sources exist only in this temporary container.
- **What I trust least:** the time limits have only been checked on a busy container. One Python reference solution (`classic-mess-token-race-to-total`) took 951 ms of its 3000 ms limit.

---

