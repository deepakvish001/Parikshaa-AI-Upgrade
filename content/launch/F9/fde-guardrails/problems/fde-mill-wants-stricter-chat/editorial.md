## Problem

**Work out one customer's rules from the base and its layers, and report every wish that was refused.**

```text
Input
1
{"base": {"wages": {"level": "off", "locked": false, "words": ["salary"]}, "pan_form": {"level": "stop", "locked": true, "words": ["pan"]}}, "customers": [[{"name": "mill", "rules": {"wages": {"level": "stop", "add": ["bonus"]}, "pan_form": {"level": "off"}}}]]}

Output
[{"refused": [["mill", "pan_form", "level"]], "rules": {"pan_form": {"level": "stop", "words": ["pan"]}, "wages": {"level": "stop", "words": ["bonus", "salary"]}}}]
```

`wages` is not locked, so level and word change. `pan_form` is locked at `stop`, and `off` would be weaker.

## Understand The Problem

- Three states of `level` differ: not named, named with a level, named with `None`.
- The lock protects the base. What a plan added on top, the company may take away again.
- A refusal must be told. A wish that disappears silently comes back as a support call.

> **Note:** Keep the refusals beside the customer's name. The person who wrote the wish should read them before the chat goes live.

## Coming Up With The Solution

### Example 1: one locked rule and two layers

Base: `claims` at `warn`, locked, words "agent". The plan sets `stop` and adds "broker". The company asks for `warn` and drops both words. `warn` is not below the base, so it is set. "broker" goes, "agent" is refused.

**Why this example?** It shows that each part of a wish is judged by itself.

### Brute force

For each rule replay all layers and collect the refusals with their place, then sort them. It is right, but reads every layer once for each rule.

### Optimal

Build a new dict with a new list of words for each rule. Walk the layers once and change only the copy. For a locked rule compare with the base: its level is the floor, its words are fixed.

## Writing The Solution

Read the input, call `rules_for`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r + w) for r rules and w wishes, with short word lists and the extra space is O(r).

Common mistake: Copying with `dict(base)`. The outer dict is new, but the lists inside are shared, and the mill's words reach the next customer.

**Read the base, write the copy, and let the lock look only at the base.**
