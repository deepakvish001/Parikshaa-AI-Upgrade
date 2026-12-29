Mrs Kaul waited two days at her hotel in Leh. The chat had told her "I have sent your bag to the hotel". The log shows that this call had timed out, and nobody knew whether it had worked. The airline now wants a short note under each reply. It may say **only what the events prove**.

**Write `honest_note(events, now)`.** `events` holds in order what the app did for one message. Return a list of lines, spelled exactly as below.

**First, about the answer.** Only the **last** event with `"kind": "answer"` counts. Its `"from"` decides:

- `"model"`: no line.
- `"saved"`: `This answer was saved AGE ago. It may have changed.` The age is `now` minus the event's `"saved_at"`, both in minutes.
- `"rules"`: `Our assistant is not working. This is a general answer.`
- There is no answer event: `I could not answer your question.`

Below 60 minutes write `AGE` in minutes, otherwise in full hours, rounded down: `0 minutes`, `1 minute`, `59 minutes`, `1 hour`, `5 hours`.

**Then one line for each action**, in the order in which their names first appear. An event with `"kind": "action"` has a `"name"` and a `"result"`: `"ok"`, `"failed"` or `"no_reply"`. The app may have tried an action more than once, so look at all its tries:

- At least one is `"ok"`: `Done: NAME. Reference REF.` with the `"ref"` of its first `"ok"` try. If that try has no `"ref"`: `Done: NAME.`
- None is `"ok"`, but at least one is `"no_reply"`: `Not sure: NAME. A person will check.`
- All are `"failed"`: `Not done: NAME. Please call the bag desk.`
