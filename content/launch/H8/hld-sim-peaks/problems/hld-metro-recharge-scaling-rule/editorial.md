## Problem

**Find a rule that is quick enough for the rush, thrifty at night, and does not add and remove the same servers again and again.**

```text
Input
2
{"load": [500, 600, 900, 1300, 1800, 2300, 2400, 2000, 1500, 1000, 700, 500], "server_rps": 500, "start": 2, "least": 1, "most": 8, "max_turns": 1, "price": 10, "budget": 510}
{"load": [500, 600, 3000, 3000, 600, 500], "server_rps": 500, "start": 2, "least": 1, "most": 8, "max_turns": 0, "price": 10, "budget": 330}

Output
{"up": 80, "down": 40, "step": 2}
overload:ok turns:ok cost:ok
null
no design
```

On the first day the load grows by a few hundred at a time, so the rule keeps up with it. On the second it jumps, and what was added for the jump may never be given back.

## Understand The Problem

- The rule sees a slot only when it is over, so its help is one slot late. The room between `up` and 100 has to last until then.
- A low `up` is safe and dear. A big step is quick and dear.
- A high `down` saves money, until it is so high that the rule removes what it has just added.

> **Note:** The rule knows nothing of the hour. It reacts to one number, how busy the servers are.

## Coming Up With The Solution

### Example 1: when a rule flaps

Take a day of 6 slots with a load of 1300 in each. A server takes 500, `start` is 4, `up` 60, `step` 2. With `down` 45 the fleet is 4, 6, 4, 6, 4, 6: at 65% busy the rule adds 2, at 43% it removes them. The load never moved, and the day has 4 turns. With `down` 40 the fleet is 4, 6, 6, 6, 6, 6, with 0 turns.

**Why this example?** One step changes how busy the servers are by itself. The gap between the limits must be wider than that change.

### Brute force

Ask the report about one rule after another until one holds. It works, since there are only 4000 rules, but it tells you nothing about what a calm day costs.

### Optimal

Three numbers with 20, 20 and 10 choices make 4000 rules. A day has at most 48 slots, so all of them are played in a moment. Drop the rules with an overload or too many turns. The cheapest of the others is compared with the budget: if it is too dear, every rule is.

## Writing The Solution

Read the input, call `rule`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rules · slots) and the extra space is O(1).

Common mistake: Copying limits like 70 and 60 from another site. Whether a gap is wide enough depends on the step and on how many servers you have: 1 more server out of 3 changes much, 1 more out of 50 hardly anything.

**Add early, remove late, and leave a gap that is wider than one step.**
