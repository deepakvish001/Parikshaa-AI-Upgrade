## Problem

**Ask the model until it gives a plan, but never more than `max_steps` times.**

```text
Input
1
{"request": "A weekend in Kasol", "max_steps": 5, "replies": [{"tool": "search_tents", "args": {"town": "Kasol"}}, {"answer": "Two nights by the river."}], "results": {"search_tents": {"free": 3}}}

Output
{"chat": [{"role": "customer", "text": "A weekend in Kasol"}, {"reply": {"args": {"town": "Kasol"}, "tool": "search_tents"}, "role": "model"}, {"result": {"free": 3}, "role": "tool"}], "ran": ["search_tents"], "returned": {"answer": "Two nights by the river.", "steps": 2, "why": "done"}}
```

Step 1 runs `search_tents` and adds two messages. Step 2 brings the plan, so `steps` is 2 and `why` is `done`.

## Understand The Problem

- One step is one call of the model, whatever it says.
- A tool's result is useful only if the model is asked once more.
- `{"answer": ""}` has the right field and still says nothing.

> **Note:** The limit is also shown to the customer's team. If many requests end with `limit`, the tools or the prompt need work, not a higher number.

## Coming Up With The Solution

### Example 1: a family that wants two nights in Tosh

`max_steps` is 3. Step 1 asks for the weather, step 2 says nothing, step 3 asks to hold a tent. The hold is not made, and the loop returns `limit` with 3 steps.

**Why this example?** It has all three kinds of reply and an end without a plan.

### Brute force

Look at the list of replies from outside, find the first real answer and write down everything before it. That works in a test, but a real model does not show its replies in advance.

### Optimal

Count the steps with a `for`. Ask the model and return at once on an answer that is not blank. If this was the last step, leave the loop before any tool runs. Otherwise add the reply and either the tool's result or the short reminder.

## Writing The Solution

Read the input, call `plan_trip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s · m) per case and the extra space is O(s).

Common mistake: Running the tool first and looking at the limit after it. The last hold is then made in the operator's name, and nobody knows its reference.

**A loop around a model needs its end written in the code, not in the prompt.**
