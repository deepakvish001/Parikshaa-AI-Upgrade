## Problem

**Choose a whole hour for every boat so that its window and all the pair rules hold.**

```text
Input     Output
2 3 2     YES
1 3       3 1
1 3
1 1 2 4
3 1 2 2
```

Boat 1 must be at least 2 hours after boat 2, and the sum may be at most 4. With hours up to 3 the only choice is 3 and 1.

## Understand The Problem

- A rule of type 1 caps a sum, type 2 asks for a large sum, type 3 orders two boats.
- Any valid hours are accepted.
- If nothing works, print `NO`.

> **Note:** Hours are at most 60, so each can be described by 60 yes-or-no questions.

## Coming Up With The Solution

### Example 1: one rule as implications

Take K = 4 and the rule t[u] + t[v] ≤ 5. If t[u] is at least 2, then t[v] must not reach 4. If t[u] is at least 3, then t[v] must not reach 3. If t[u] is at least 4, then t[v] must not reach 2. Each line has two yes-or-no facts.

**Why this example?** It shows how a rule about numbers turns into pairs of facts.

### Brute force

Try all hours in all windows. With 300 boats and 60 hours this is far beyond any computer.

### Optimal

Let g(i, a) mean "t of boat i is at least a". Add g(i, a+1) implies g(i, a), force g(i, lo) true and g(i, hi+1) false. For every rule and every value a of one boat, write the matching clause of two literals. Then build the implication graph with both directions, find strongly connected components, and fail if a variable and its opposite share one. Otherwise each boat takes its largest true threshold.

## Writing The Solution

Read the input, call `departures`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:departure-hours-that-keep-ever-run]]

The time complexity is O((n + m) · K) and the extra space is O((n + m) · K).

Common mistake: forgetting the chain between thresholds, or adding an implication without its contrapositive.

**A small integer can be a row of true-false thresholds.**
