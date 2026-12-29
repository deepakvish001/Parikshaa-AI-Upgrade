Run a changed agent on recorded tool calls, and tell whether it finishes or leaves the record.

The agent told a houseboat customer a wrong price on Monday and was changed since. Would it still go wrong? The suppliers must not be called again.

**Write `replay(trace, agent, changing, ignore)`.**

- `trace`: the record in order, each call `{"tool": ..., "args": {...}, "answer": ...}`.
- `agent.next(None)` starts the agent. It returns `{"tool": ..., "args": {...}}`. Give it the answer with `agent.next(answer)`, until it returns `{"done": text}`.
- `changing`: the tools that change the world, such as a hold.
- `ignore`: field names that do not count, at any depth, such as a request number.

Two calls are **the same** if tool and args are equal as JSON (so `1` and `true` differ), whatever the order of fields.

The changing calls cut the record into **sections**: what stands before a hold is one section, what follows it the next. The hold itself is in no section.

1. **A changing call** must be the same as the **next** changing call of the record. Give its answer; you are now in the next section.
2. **Any other call** gets its answer from the same calls in the section you are in, in any order with other calls. The first time it gets the first one's answer, then the second one's, and so on; when they are used up, the last one's again.
3. If there is no such answer, the agent has **left** the record. Stop at once.

**Return** `{"end": "done", "text": text, "not_asked": n}`, where `n` counts the recorded calls whose answer was never given. Or **return** `{"end": "left", "call": the agent's call as it made it, "recorded": r}`, where `r` is the next changing call of the record as `{"tool": ..., "args": ...}`, or `None` if there is none left.
