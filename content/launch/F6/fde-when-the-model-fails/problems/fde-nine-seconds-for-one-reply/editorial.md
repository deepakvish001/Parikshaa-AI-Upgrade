## Problem

**Share one fixed time among a chain of steps, so that the necessary ones always get their part.**

```text
Input
2
{"deadline": 9000, "waited": 0, "steps": [{"name": "find_bag", "limit": 2000, "least": 500, "must": true, "takes": 800, "ok": true}, {"name": "model", "limit": 5000, "least": 2000, "must": true, "takes": 3000, "ok": true}, {"name": "polite", "limit": 2000, "least": 1000, "must": false, "takes": 2500, "ok": true}]}
{"deadline": 9000, "waited": 0, "steps": [{"name": "find_bag", "limit": 2000, "least": 500, "must": true, "takes": 100, "ok": false}, {"name": "model", "limit": 5000, "least": 2000, "must": true, "takes": 3000, "ok": true}]}

Output
{"at": 5800, "end": "done", "ran": [["find_bag", 2000], ["model", 5000], ["polite", 2000]]}
{"at": 100, "end": "failed", "ran": [["find_bag", 2000]]}
```

In case 1 nobody is short of time. In case 2 a necessary step fails, and the rest of the chain would be useless work.

## Understand The Problem

- The deadline belongs to the passenger, so the time in the queue counts.
- `limit` protects us from one hanging step, the deadline protects the passenger from all of them.
- An optional step may never take what a necessary one needs.

> **Note:** Hand the time that is left to the called service as well. Then it stops working on a reply that nobody waits for.

## Coming Up With The Solution

### Example 1: a short chain on a slow evening

Deadline 4000, waited 500. Step A must, limit 3000, least 300; step B optional, limit 1000, least 600; step C must, limit 2500, least 2000. A gets min(3000, 4000 − 500 − 2000) = 1500 and uses 1200. At 1700, B could get 300, less than 600, so it is left out. C gets 2300.

**Why this example?** It shows all three outcomes: a step cut down, a step left out, and a step that gets more than its least.

### Brute force

Work it out on paper from the times of the steps, and add up the later needs again for each step.

### Optimal

Add up the `least` of all necessary steps once. When a necessary step's turn comes, take its own part off. Give the smaller of its limit and what is free now, and compare that with its `least` before you start it. The clock is asked anew each time.

## Writing The Solution

Read the input, call `run_chain`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s) per case and the extra space is O(1).

Common mistake: Working out all shares at the beginning. A step that ends early then gives its time to nobody.

**Timeouts are for steps, the deadline is for the person who waits.**
