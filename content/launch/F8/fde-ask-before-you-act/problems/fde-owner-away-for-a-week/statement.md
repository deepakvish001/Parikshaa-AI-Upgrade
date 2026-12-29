Decide whether each step of an agent runs, from its own rights **and** those of the person who asked.

Sonu may not pay anything. He asked the agent of Devika's grocery to pay a mill, and it did, because the **agent** may. When Devika is away, Arjun may act for her, within limits.

**Write `log_steps(agent, events)`.** `agent` is a dict from a right (`"order"`, `"pay"`, …) to the largest amount in rupees for which the agent may use it. `events` are in order of time, each with a `day` (a whole number) and `do`:

- `"give"`: `who` may now use `right` himself up to `up_to`. It replaces his earlier limit for this right.
- `"leave"`: `who` has left. His own rights and every cover from him or for him end now.
- `"cover"`: `by` may act for `of` with `right`, up to `up_to`, through the day `until`. It replaces an earlier cover with the same `of`, `by` and `right`.
- `"ask"`: `who` asks the agent for `job`.
- `"say"`: `who` writes `text` about `job`. This gives nobody a right and does not change who asked.
- `"step"`: the agent wants to use `right` for `amount` in `job`. Decide with the rights **of this moment**.

**Return a list with one dict for each step, in order.** The first rule that fits decides (`p` is the person who asked for the job):

1. The agent's limit for the right is missing or below the amount: `{"verdict": "stop", "why": "agent"}`.
2. The own limit of `p` covers the amount: `{"verdict": "run", "asked_by": p, "name": p}`.
3. `p` has a cover that covers it: `{"verdict": "run", "asked_by": p, "name": of}`. A cover is worth the smaller of its `up_to` and the limit that `of` **himself** has now; a cover that `of` got does not count. Of several, take the one worth least, then the `of` first in the alphabet.
4. Somebody's own limit covers the amount: `{"verdict": "ask", "whom": [...]}` with all such people, in any order.
5. Otherwise `{"verdict": "stop", "why": "nobody"}`.
