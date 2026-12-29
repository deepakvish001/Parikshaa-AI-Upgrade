A tour operator in Manali has a trip planner agent on its website. On Friday night one request for a weekend in Kasol ran until morning: 900 calls of the model, and tents were held that nobody wanted. Another customer got an empty message as his plan.

**Write `plan_trip(model, tools, request, max_steps)`**, the loop of the agent. Keep the chat in a list. It begins with `{"role": "customer", "text": request}`.

One **step** is one call of `model.reply(chat)`. It returns a dict of one of these kinds:

- `{"answer": text}`: the plan is ready. Return `{"answer": text, "steps": steps so far, "why": "done"}`.
- `{"tool": name, "args": {...}}`: run `tools.run(name, args)`, which returns a result. Then add two messages to the chat: `{"role": "model", "reply": the reply}` and `{"role": "tool", "result": the result}`.
- Anything else is **nothing**: a dict with no `answer` and no `tool`, or an `answer` that is empty or only spaces. Add `{"role": "model", "reply": the reply}` and `{"role": "system", "text": "Call a tool or give the answer."}`. The step still counts.

If `max_steps` steps bring no answer, return `{"answer": None, "steps": max_steps, "why": "limit"}`. A tool that the model asks for in the **last** step is not run: nobody would read its result, and a tent would stay held.
