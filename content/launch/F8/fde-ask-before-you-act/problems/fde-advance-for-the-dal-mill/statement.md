Decide whether an agent may take a big payment step now, from the approvals people have given.

A wholesale grocer's agent paid ₹6,00,000 to a mill that closed a week later. Both approvals came from Suresh, who has two logins.

**Write `big_step(step, people, events)`.**

- `step` has `amount`, in rupees; `asked_by`, the person who asked the agent for it; and `two_from`: from this amount on, two people are needed, below it one.
- `people`: a dict from a person to `{"logins": [...], "up_to": ...}`. `up_to` is the largest amount this person may approve. A login that belongs to nobody in `people` counts for nothing.
- `events`, in order of time:
  - `{"login": ..., "say": ...}` is a tap. `say` is `"yes"`, `"no"` or `"back"`, which takes back what this person said before.
  - `{"edit": True}`: the step was changed. Everything said **before** it is void.

Of each person only the last word counts, whatever login it came from. **Return the dict of the first rule that fits:**

1. Somebody's word is no: `{"state": "stopped", "by": [...]}` with everybody whose word is no. Anyone in `people` may stop a step, also the one who asked.
2. The people whose word is yes, **without the one who asked**, are as many as needed, and at least one of them has an `up_to` that covers the amount: `{"state": "go", "by": [...]}` with all of these people.
3. Otherwise `{"state": "wait", "by": [...]}`, again with these people.

`by` holds the names of people, not logins, in any order.
