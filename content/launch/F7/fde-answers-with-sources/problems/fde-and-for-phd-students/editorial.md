## Problem

**Fill the gaps of a short question from the talk before it, and ask back when that would be a guess.**

```text
Input
1
{"gap": 30, "names": {"rule": ["re-evaluation", "guest stay"], "group": ["phd", "first year"], "ask": ["fee", "last date"]}, "talk": [{"who": "student", "at": 0, "text": "What is the fee for re-evaluation?"}, {"who": "helper", "at": 1, "text": "Rs 750 a paper."}, {"who": "student", "at": 2, "text": "And for PhD?"}]}

Output
{"ask": "fee", "group": "phd", "rules": ["re-evaluation"]}
```

"And for PhD?" gives only a group. The latest rule is re-evaluation, and the fee was asked in that same message.

## Understand The Problem

- The three things have different lives: a group lasts, an ask dies with its rule.
- `choose` with two names lets the helper ask "Guest stay or late entry?"; with none it asks for the topic.
- The student's own words decide, not what the helper happened to mention.

> **Note:** Many teams let a model rewrite the question. The rules here are what you test that rewriting against.

## Coming Up With The Solution

### Example 1: a day scholar with two questions

"Form for hall ticket, final year", then "And mess leave?", then "The office?". The state is hall ticket, final year, form; then mess leave, final year, nothing; then mess leave, final year, office.

**Why this example?** The middle message shows the ask being cleared while the group stays.

### Brute force

Collect the student's messages since the last long silence. Search back for the newest rule, then the newest group, then the newest ask that is not older than the rule. It works, and reads the talk several times.

### Optimal

Go forward once and keep rules, group, ask and the time. After a long silence empty the state. A named rule replaces the rules and clears the ask; then a group or an ask of the same message is written in.

## Writing The Solution

Read the input, call `stand_alone`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) per case and the extra space is O(1).

Common mistake: Clearing the ask after reading it. In "fee for guest stay" both stand in one message, and the fee would be lost.

**Carry over what still belongs, and ask when two things fit.**
