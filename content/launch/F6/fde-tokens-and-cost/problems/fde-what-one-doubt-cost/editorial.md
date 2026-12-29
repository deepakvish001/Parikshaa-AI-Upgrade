## Problem

**Add up what each doubt cost, from the usage of its calls and three prices.**

```text
Input
1
{"prices": {"small": {"input": 8000, "cached": 800, "output": 40000}, "big": {"input": 25000, "output": 125000}}, "calls": [{"doubt": "D1", "model": "small", "usage": {"input": 1000, "cached": 600, "output": 200}}, {"doubt": "D1", "model": "big", "usage": {"input": 1000, "output": 100}}, {"doubt": "D2", "model": "small", "usage": {"input": 500, "cached": null, "output": 50}}]}

Output
{"D1": {"cost": 49180000, "unmeasured": 0}, "D2": {"cost": 6000000, "unmeasured": 0}}
```

D1 needed two calls on two models. They cost 11680000 and 37500000 millionths of a paisa, together 49180000.

## Understand The Problem

- `cached` is a part of `input`, not something on top of it.
- Prices are for a million tokens; leaving the million out of the sum keeps every number whole.
- A call without usage is money nobody can see, so the report shows how many there are.

> **Note:** Compare your monthly total with the vendor's invoice. If yours is lower, the unmeasured calls are the first place to look.

## Coming Up With The Solution

### Example 1: a doubt about triangles

Input 3000 with 2000 cached, output 100, prices 10, 1 and 40. Fresh input costs 1000 × 10 = 10000, cached 2000 × 1 = 2000, output 100 × 40 = 4000. The call costs 16000.

**Why this example?** The cached pile is the larger one and still costs the least, which is why it must be kept apart.

### Brute force

For each doubt read the whole log again and write out its bill lines. It is right, but a school day with 300 doubts would read the log 300 times.

### Optimal

Walk the log once. Open the row of the doubt first, so that it exists whatever happens. If there is no usage, count it and go on. Otherwise add the three products to the row.

## Writing The Solution

Read the input, call `doubt_costs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c) per case and the extra space is O(d).

Common mistake: Writing `price.get("cached") or price["input"]`. It looks like a safe fallback, but 0 is false in Python, so a free cache is billed in full.

**Missing and zero are two different facts in a price list, and code must read them differently.**
