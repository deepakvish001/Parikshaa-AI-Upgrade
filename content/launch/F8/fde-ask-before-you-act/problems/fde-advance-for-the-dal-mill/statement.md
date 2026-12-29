A wholesale grocer's rule was "two approvals for a big payment". The agent paid ₹6,00,000 in advance to a dal mill that closed the next week. It had two approvals: Suresh had tapped yes on his phone, and yes again on the office computer, where he has another login. Nobody else had known.

**Write `big_step(step, people, events)`.** It says whether the agent may take the step now.

- `step` has `amount`, in rupees; `asked_by`, the person who asked the agent for it; and `two_from`: from this amount on, two people are needed, below it one.
- `people` is a dict from a person to `{"logins": [...], "up_to": ...}`. `up_to` is the largest amount that this person may approve. A login that belongs to nobody in `people` (somebody who has left) counts for nothing.
- `events` come in order of time. `{"login": ..., "say": ...}` is a tap, and `say` is `"yes"`, `"no"` or `"back"`, which takes back what this person said before. `{"edit": True}` means that the step was changed: everything said **before** it is void, since nobody has seen the new step.

Of each person only the last word counts, whatever login it came from. Then the first rule that fits decides:

1. Somebody's word is no: `{"state": "stopped", "by": [...]}` with everybody whose word is no. Any person in `people` may stop a step, also the one who asked for it.
2. The people whose word is yes, **without the one who asked**, are enough: there are as many as needed, and at least one of them has an `up_to` that covers the amount. `{"state": "go", "by": [...]}` with all of these people.
3. Otherwise `{"state": "wait", "by": [...]}`, again with these people.

`by` holds the names of people, not logins, in any order.
