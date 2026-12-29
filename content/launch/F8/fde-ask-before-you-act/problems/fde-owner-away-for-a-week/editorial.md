## Problem

**Decide each step with the rights of the person who asked, as they are at that moment, and write down whose right it was.**

```text
Input
1
{"agent": {"pay": 500000, "order": 100000}, "events": [{"day": 1, "do": "give", "who": "Devika", "right": "pay", "up_to": 500000}, {"day": 1, "do": "ask", "job": "J1", "who": "Sonu"}, {"day": 1, "do": "step", "job": "J1", "right": "pay", "amount": 200000}, {"day": 2, "do": "cover", "of": "Devika", "by": "Arjun", "right": "pay", "up_to": 250000, "until": 8}, {"day": 3, "do": "ask", "job": "J2", "who": "Arjun"}, {"day": 3, "do": "step", "job": "J2", "right": "pay", "amount": 200000}, {"day": 3, "do": "step", "job": "J2", "right": "order", "amount": 150000}, {"day": 9, "do": "step", "job": "J2", "right": "pay", "amount": 200000}]}

Output
[{"verdict": "ask", "whom": ["Devika"]}, {"asked_by": "Arjun", "name": "Devika", "verdict": "run"}, {"verdict": "stop", "why": "agent"}, {"verdict": "ask", "whom": ["Devika"]}]
```

Sonu's step must go to Devika. Arjun's runs in her name while the cover lasts, and not on day 9. The order fails at the agent's own limit.

## Understand The Problem

- `"say"` changes nothing, whoever writes it.
- The worth of a cover is never above what its giver has now.
- The first check is the agent's own limit.

> **Note:** The two names in the log answer different questions: who wanted it, and who has to answer for it.

## Coming Up With The Solution

### Example 1: a son who signs for a parcel with his mother's letter in his hand

Leela may pay 80 and gives Arjun a cover of 100 until day 5. Day 4, 70: runs in Leela's name. Leela's limit is set to 50. Day 5, 70: the cover is worth 50 now, nobody else can: stop.

**Why this example?** The cover itself was never touched, and still it became weaker.

### Brute force

At each step read the whole past backwards for every limit and every cover. It needs no state, but it reads the same events again for every step.

### Optimal

Replay the events once. Keep own limits by person, covers by giver, taker and right, and the asker of each job. At a step go down the five rules, and work out the worth of a cover only there.

## Writing The Solution

Read the input, call `log_steps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(e * (p + c)) per case, for p people and c covers and the extra space is O(p + c).

Common mistake: Copying the giver's limit into the cover on the day it is given. Later changes then never reach it.

**The agent lends its hands, never its rights.**
