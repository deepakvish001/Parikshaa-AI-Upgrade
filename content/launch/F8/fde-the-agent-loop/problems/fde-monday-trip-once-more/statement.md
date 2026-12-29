On Monday the agent of a houseboat operator told a customer a wrong price. The agent has been changed since, and the owner asks: "Would it still go wrong on Monday's chat?" The suppliers must not be called again: prices have changed, and a second hold would cost money. But every tool call of Monday was recorded.

**Write `replay(trace, agent, changing, ignore)`.** `trace` is the record in order, each call `{"tool": ..., "args": {...}, "answer": ...}`. `agent.next(None)` starts the agent; it returns `{"tool": ..., "args": {...}}`, and you give it an answer with `agent.next(answer)`, until it returns `{"done": text}`.

Two calls are **the same** if tool and args are equal as JSON (so `1` and `true` differ), whatever the order of fields. Fields whose name is in `ignore`, such as a request number, do not count, at any depth.

Tools in `changing` change the world. They cut the record into **sections**: a hold belongs to no section, what stands before it is one section and what follows it the next. A price asked after the hold is not the price before it.

- **A changing call** must be the same as the **next** changing call of the record. Then give its answer, and from now on you are in the next section.
- **Any other call** gets its answer from the same calls in the section you are in, in any order with other calls. The first time it gets the first one's answer, the second time the second one's, and so on; when they are used up, the last one's again.
- If there is no such answer, the agent has **left** Monday's road. Stop at once: nobody knows what the supplier would have said.

Return `{"end": "done", "text": text, "not_asked": n}`, where `n` counts the recorded calls whose answer was never given. Or return `{"end": "left", "call": the agent's call as it made it, "recorded": r}`, where `r` is the next changing call of the record as `{"tool": ..., "args": ...}`, or `None` if there is none left.
