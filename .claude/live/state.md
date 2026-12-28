# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/web-mongo-server`, on top of `c8db28d1708124fa8d3b0d2dce16a0cf84d125c5`
- Session: `f4a597da-a5c1-5f91-963f-a26698f2f693`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

This session is being continued from a previous conversation that ran out of context. The summary below covers the earlier portion of the conversation.

<system-reminder>
<tools-used-before-summary>Bash, CrossSessionMessage, ReadNotifications, ToolSearch, WebSearch, WrapUp, mcp__claude-code-remote__get_environment, mcp__claude-code-remote__list_sessions, mcp__claude-code-remote__send_message</tools-used-before-summary>
</system-reminder>
Summary:
## 1. Primary Request and Intent

The task arrived in the session's opening system-reminder (stored seed prompt from the parent/coordinator session, `@parent` = session_01MiRzQ7W2DTsxgVom3je2T6). Verbatim essentials:

> You build a small in-memory database server for Parikshaa's Code Studio that the official MongoDB Node driver talks to, so that learners can solve MongoDB problems on our judge. Branch claude/web-mongo-server, made from the checked-out branch claude/web-lane-studio; **push only there; no pull request; no deploy**. The design is decided: docs/learn/WEB-STUDIO.md, part three…
> A package of its own (packages/mongo-lite…), … the wire protocol the driver needs…, insert, find…, cursors and getMore, count, distinct, update (…), findAndModify, delete, bulkWrite, aggregate with $lookup…, window functions; createIndex with unique, compound, partial, TTL and listIndexes; validators with $jsonSchema; simple transactions of one server; the same error codes and messages as the real one for what learners meet… `explain` honest and small… A clear error that names whatever it lacks, never a silent wrong answer. Seeds from EJSON. Starts in well under a second, small memory, listens only where it is told.
> Correctness is the danger ("nearly right"), so the tests are the heart: a comparison suite of several hundred operations with fixed data, run against ours and against real MongoDB… CI job … **(only the test uses the real server; it is never shipped, its licence does not allow offering it as a service)**… say plainly what was compared and what was not. Also try mongoose on it and tell me if it is safe to give to learners.
> First … push a version good enough for writers … tell me the commit and how to use it; session 3A (claude/web-node-judge) calls it from the judge and defines the `db` check: agree the interface… Then the rest. Use subagents where parts are independent. **Keep commands under 4 minutes. Never use an API key from the environment. Push after every slice. Never mount over this container's own /proc.**

That was all delivered (reported at commit c863a4ab4). The current turn began with a notification of 9 queued messages; the coordinator's (parent's) follow-up asks, in scope of the same task:
- Order: comparison suite; $jsonSchema validators; explain; window functions, $out/$merge (all done). 
- "Every reference and wrong solution of W8 and W12 should run against both, ours and the real one: give the lanes one command for it if mongod can be had in their sessions the same way (conda-forge, f …

## Claude's latest messages (newest last)

Ten out of ten. As a control, I want to know that these local servers really do change `$group` order between starts; otherwise ten passes would prove little.

---

The other query engine does order groups differently. Now both disturbances, each checked first on the **old** operations: they must catch CI's two failures, or the check is worthless.

---

With our open orders reversed, 0 of 2,139 differ. Committing as a follow-up: the first commit is already pushed, so I'll add to it rather than rewrite it.

---

The test cases that made CI's `mongo` job fail are fixed and pushed as `c8db28d17`, but the job itself hasn't run on the fix yet. I can't run CI's Docker version of MongoDB here, so its next run is the real check.

**Cause:** two test cases did a `$group` and then a `$merge` without sorting in between. MongoDB doesn't promise an order for groups, and CI's build orders them differently from the one I recorded answers on. The practice database was not at fault and hasn't changed.

**Fix:** I looked through the whole list for the same weakness, such as sorts with ties or a `$limit` straight after `$group`. The list now has 2,139 operations.

**Checks:**
- **Ten real servers, each started from nothing:** all ten passed. This proves less than it sounds, because my build gives the same group order at every start.
- **Our engine with its unpromised orders reversed:** the old list had 24 operations that changed, including CI's failure; the new list has none.
- **The real server on its other query engine, which orders groups differently:** apart from query plans, only the wording of three error messages differs.

**Left as is:** cases that read without a sort still expect insertion or index order. MongoDB doesn't formally promise that either, but CI's first run agreed on all of them.

The coordinator asked for one commit, but there are two. I had already pushed the first when I found more cases, and its message gives a wrong reason, which the second corrects.

---

