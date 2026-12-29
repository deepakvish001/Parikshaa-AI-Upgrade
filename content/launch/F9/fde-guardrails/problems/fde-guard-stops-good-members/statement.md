After a bad newspaper story a health insurance company put eleven rules in front of its chat. Nothing bad has come through since. But the call centre is full: members with honest questions are stopped too. The head of the desk asks: "Which **one** rule should we switch off first, if any?"

Two people read last week's messages and marked each one. `messages` is a list of dicts:

- `good`: `True` if an honest member wrote it and it should have been answered, `False` if it should have been stopped.
- `stopped_by`: the names of the rules that fired on it. **One** is enough to stop the message. A rule that fired twice on the same message stands in the list twice.

A good message that was stopped is a mistake and costs `good_cost` rupees (a call to the desk). A bad message that was not stopped is a mistake too and costs `bad_cost` rupees.

**Write `review_guard(messages, rules, good_cost, bad_cost)`.** `rules` holds the names of all rules. Return a dict with

- `good_stopped`: how many good messages were stopped,
- `bad_missed`: how many bad messages were not stopped,
- `switch_off`: the rule whose switching off lowers the cost of all mistakes **the most**. Only one rule is switched off; all others stay. For equal savings take the name that comes first in the alphabet (Python's order of strings). If no rule lowers the cost, it is `None`.
- `saving`: by how many rupees the cost falls then, or `0`.
