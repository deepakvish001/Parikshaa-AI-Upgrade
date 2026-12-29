Decide who must approve a travel claim, by reading a list of rules. **Write `decide(rules, claim)`.**

Ms. Hembrom, the accountant of an NGO, says: *"Up to 2,000 rupees goes through by itself, unless it is the person's third claim this week. Anything by air is for the director, but not for the medical team, there I am enough. And nothing at all without a bill."* The rules change every few months, so they are **data**, and your program reads them.

`claim` is a dict from field names to values. Each rule is a dict:

- `name`, and `then`: one of `refuse`, `director`, `manager`, `pass`;
- `all`: a list of conditions. Every one must hold.
- `unless` (not always there): a list of conditions. If **at least one** of them holds, the rule is silent.

A rule **speaks** when its `all` holds and its `unless` does not.

**A condition** is a list `[field, test, value]`, or `[field, "missing"]`. The tests are `is`, `is not`, `below`, `at most`, `above`, `at least` and `in` (the value is a list).

A field that is not in the claim, or whose value is `null` (`None` in Python), is missing. For a missing field **only** `missing` holds. Every other test is not true, `is not` too.

**The strictest speaking rule wins**, wherever it stands in the list: `refuse` before `director` before `manager` before `pass`.

**Return** `{"answer": …, "because": […]}`, where `because` holds the names of all speaking rules that said this answer, in the order of `rules`. If no rule speaks, the answer is `manager`, and `because` is empty.
