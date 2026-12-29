Turn the events of one chat message into a short note that says **only what the events prove**.

An airline's chat told a passenger "I have sent your bag to the hotel". The call had timed out, and nobody knew whether it had worked.

**Write `honest_note(events, now)`.** `events` holds in order what the app did for one message. **Return a list of lines**, spelled exactly as below.

**First, the answer.** Only the **last** event with `"kind": "answer"` counts. Its `"from"` decides:

- `"model"`: no line.
- `"saved"`: `This answer was saved AGE ago. It may have changed.` The age is `now` minus the event's `"saved_at"`, both in minutes.
- `"rules"`: `Our assistant is not working. This is a general answer.`
- No answer event: `I could not answer your question.`

Below 60 minutes, `AGE` is in minutes, otherwise in full hours, rounded down: `0 minutes`, `1 minute`, `59 minutes`, `1 hour`, `5 hours`.

**Then one line for each action**, in the order in which their names first appear. An event with `"kind": "action"` has a `"name"` and a `"result"`: `"ok"`, `"failed"` or `"no_reply"`. Look at all tries of the action:

- At least one `"ok"`: `Done: NAME. Reference REF.` with the `"ref"` of its first `"ok"` try. If that try has no `"ref"`: `Done: NAME.`
- No `"ok"`, but at least one `"no_reply"`: `Not sure: NAME. A person will check.`
- All `"failed"`: `Not done: NAME. Please call the bag desk.`
