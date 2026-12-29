## Problem

**Count both kinds of mistakes and find the single rule whose absence saves the most.**

```text
Input
1
{"messages": [{"good": true, "stopped_by": ["digits"]}, {"good": true, "stopped_by": ["digits"]}, {"good": true, "stopped_by": []}, {"good": false, "stopped_by": ["orders"]}, {"good": false, "stopped_by": []}], "rules": ["digits", "orders"], "good_cost": 60, "bad_cost": 500}

Output
{"bad_missed": 1, "good_stopped": 2, "saving": 120, "switch_off": "digits"}
```

Two good messages were stopped and one bad one was missed. Without `digits` both good ones pass, which saves 120.

## Understand The Problem

- `good_stopped` is what the call centre feels, `bad_missed` is what the newspaper writes about.
- A message leaves the queue only when its **last** rule goes.
- A saving of 0 is no reason to touch a safety rule.

> **Note:** Before a rule is really switched off, read the bad messages that it alone stopped. A few numbers from one week are not much.

## Coming Up With The Solution

### Example 1: three rules in a quiet week

Good cost 40, bad cost 300. Rule A alone stopped 9 good and 1 bad message: 360 minus 300 is 60. Rule B alone stopped 2 good ones: 80. Rule C fired most often, on 30 good messages, but always beside A: 0. So B goes first.

**Why this example?** The loudest rule is the worst choice here, and only the count of lone stops shows it.

### Brute force

Compute the whole cost again for each rule with that rule taken out. It is easy to trust, and goes through all messages once for every rule.

### Optimal

Go through the messages once. Turn the fired names into a set, count both mistakes, and if exactly one name is left, book the message to it: plus for a good one, minus for a bad one. The largest saving above 0 wins, the first name on a tie.

## Writing The Solution

Read the input, call `review_guard`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m + r) for m messages and r rules and the extra space is O(r).

Common mistake: Ranking rules by how many good messages they fired on. Rules overlap, and switching off one of two changes nothing for the member.

**Judge a guard by what it alone does, in both directions.**
