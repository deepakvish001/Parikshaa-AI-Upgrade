Run an agent's steps inside a money and time budget, and always keep enough for the closing step.

A tour operator's agent spent all its money on steps. Nothing was left to write the trip plan, and the visitor saw an empty page.

**Write `run_steps(steps, desk, budget, deadline, closing)`.**

- `steps`: the agent's ideas in order of worth, each `{"name": ..., "most_paise": ..., "most_seconds": ...}`. It can cost and last at most this.
- `desk.do(step)` does the step and returns `{"paise": n}`, what was charged. If the bill did not come, it returns `{"paise": None}`; then count the step's `most_paise`.
- `desk.now()`: seconds since the visitor pressed the button.
- `desk.close()` writes the plan. It takes at most `closing["most_paise"]` and `closing["most_seconds"]`.

Rules:

1. Do a step only if, **even at its most, the closing still fits after it**: in money (at most `budget` paise in all) and in time (over at `deadline` or before). Exactly fitting is fine.
2. If a step does not fit, leave it out and look at the next.
3. Call `desk.close()` exactly once, at the end, even when money or time for it is already short.

**Return** `{"spent": paise for the steps, without the closing, "left_out": [...]}`. `left_out` has one entry for each step left out, in order: `{"name": ..., "for": [...]}`, with `"money"`, `"time"` or both in this order.
