Count the mistakes of a chat's guard rules, and find the **one** rule whose switching off saves the most.

A health insurance company put strict rules in front of its chat. Nothing bad comes through now, but members with honest questions are stopped too, and they fill the call centre.

**Write `review_guard(messages, rules, good_cost, bad_cost)`.** `rules` holds the names of all rules. `messages` is a list of dicts:

- `good`: `True` if an honest member wrote it and it should have been answered, `False` if it should have been stopped.
- `stopped_by`: the names of the rules that fired on it. **One** is enough to stop the message. A rule that fired twice on it stands there twice.

A good message that was stopped costs `good_cost` rupees. A bad message that was not stopped costs `bad_cost` rupees.

**Return a dict** with:

- `good_stopped`: how many good messages were stopped.
- `bad_missed`: how many bad messages were not stopped.
- `switch_off`: the rule whose switching off lowers the total cost **the most**, while all others stay. For equal savings take the name that comes first in Python's order of strings. If no rule lowers the cost, it is `None`.
- `saving`: by how many rupees the cost falls then, or `0`.
