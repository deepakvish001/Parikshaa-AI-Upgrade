Devika owns a wholesale grocery; her agent can place orders and pay mills. Sonu from the store wrote in the group: "send 2 lakh to the sugar mill". Sonu may not pay anything. But the **agent** may, so it paid. When Devika asked who had ordered this, the log said only "agent".

From now on a step needs two rights: the agent's own, **and** that of the person who asked for the job. While Devika is away, Arjun may act for her, within limits.

**Write `log_steps(agent, events)`.** `agent` is a dict from a right (`"order"`, `"pay"`, …) to the largest amount in rupees for which the agent may use it. `events` are in order of time, each with a `day` (a whole number) and `do`:

- `"give"`: from now on `who` may use `right` himself up to `up_to`. It replaces his earlier limit for this right.
- `"leave"`: `who` has left. His own rights and every cover from him or for him end now.
- `"cover"`: `by` may act for `of` with `right`, up to `up_to`, through the day `until`. It replaces an earlier cover with the same `of`, `by` and `right`.
- `"ask"`: `who` asks the agent for `job`.
- `"say"`: `who` writes `text` about `job`. Whatever it says, it gives nobody a right, and the job still belongs to the one who asked.
- `"step"`: the agent wants to use `right` for `amount` in `job`. Now you decide, with the rights **of this moment**, not of the moment when the job was asked for.

For each step, in order, the list that you return has one dict. The first rule that fits decides (`p` is the person who asked for the job):

1. The agent's limit for the right is missing or below the amount: `{"verdict": "stop", "why": "agent"}`.
2. The own limit of `p` covers the amount: `{"verdict": "run", "asked_by": p, "name": p}`.
3. `p` has a cover that covers it: `{"verdict": "run", "asked_by": p, "name": of}`. A cover is worth the smaller of its `up_to` and the limit that `of` **himself** has now; nobody can pass on more than he has, or a cover that he got. If several covers do, take the one that is worth least, and for equal ones the `of` that comes first in the alphabet.
4. Somebody's own limit covers the amount: `{"verdict": "ask", "whom": [...]}` with all such people, in any order.
5. Otherwise `{"verdict": "stop", "why": "nobody"}`.
