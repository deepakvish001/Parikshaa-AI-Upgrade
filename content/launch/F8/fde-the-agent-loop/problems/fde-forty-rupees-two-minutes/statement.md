A tour operator in Jaipur offers a free trip plan on its website. The owner allows forty rupees for each plan, and the visitor waits two minutes at most. The agent stopped when the money was gone. Then nothing was left to write the plan, and the visitor saw an empty page.

**Write `run_steps(steps, desk, budget, deadline, closing)`.** `steps` are the agent's ideas in order of worth, each `{"name": ..., "most_paise": ..., "most_seconds": ...}`: it can cost and last so much, but often less.

- `desk.do(step)` does the step and returns `{"paise": n}`, what was charged. When the bill did not come, it is `{"paise": None}`; then count the step's `most_paise`.
- `desk.now()` is the number of seconds since the visitor pressed the button. Doing a step takes time.
- `desk.close()` writes the plan for the visitor. It costs at most `closing["most_paise"]` and `closing["most_seconds"]`.

Do a step only if, **even at its most, the closing still fits after it**, in money (at most `budget` paise in all) and in time (over at `deadline` or before). Exactly fitting is fine. If a step does not fit, leave it out and look at the next: a smaller one may still fit.

Call `desk.close()` once at the end, always, also when time or money for it is already short. Return `{"spent": paise for the steps, without the closing, "left_out": [...]}`. `left_out` has one entry for each step you left out, in order: `{"name": ..., "for": [...]}`, with `"money"`, `"time"` or both in this order.
