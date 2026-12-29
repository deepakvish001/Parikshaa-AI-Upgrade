## Problem

**Decide film by film whether it can still be promised, and hand out the daily lines to those that can.**

```text
Input
1
{"limits": [500, 500, 0, 800], "films": [{"name": "Kaveri", "lines": 700, "ready": 0, "due": 1}, {"name": "Nila", "lines": 900, "ready": 1, "due": 3}, {"name": "Puyal", "lines": 400, "ready": 3, "due": 3}]}

Output
{"days": [{"Kaveri": 500}, {"Kaveri": 200, "Nila": 300}, {}, {"Nila": 600}], "refused": ["Puyal"]}
```

In sample 2 `Mazhai` is accepted although days 0 and 1 seemed full: 700 lines of `Kaveri` can go out later.

## Understand The Problem

- To accept a film is a question about all plans, not about the plan you have now.
- A film can use only the days from `ready` to `due`.
- A refusal does not end the work; the next film is asked with the same accepted ones.

> **Note:** Ms. Revathi will ask what it would take to keep a refused film. The answer is one more line of work: raise a limit and call the function again.

## Coming Up With The Solution

### Example 1: limits 2, 2 and films of 2 lines each, due on day 1 and on day 0

The first film alone would go out on day 0. The second is due on day 0. Play again with the nearest due first: the second film takes day 0, the first moves to day 1. Both are in time. The first plan had nothing free on day 0, and still the answer is yes.

**Why this example?** It is the smallest case in which a film has to move.

### Brute force

For every stretch of days add up the films that must lie entirely in it, and compare with the limits there. If no stretch is too full, a plan exists. That needs no plan at all, but it looks at 820 stretches of 40 days for each film.

### Optimal

Play the days for the accepted films and the new one. Each day goes to the nearest due date first. This is the best one can do: exchanging two pieces so that the more urgent one goes earlier never makes anyone late. If a film is unfinished after its `due`, refuse the new one. Otherwise keep this run as the plan.

## Writing The Solution

Read the input, call `plan_films`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(f² · d) for f films and d days and the extra space is O(f + d).

Common mistake: Looking for free lines in the present plan. That keeps earlier films where they happen to stand.

**Test a promise with the most urgent order, and let the plan move freely until it is announced.**
