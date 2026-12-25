## Problem

**Find the kitchen whose closing strands the most customers, then adds the most minutes.**

```text
Input     Output
4 3 2     1 3 9
1 2 3 1
1 4
1 2 5
2 3 1
4 3 9
```

Junctions 1 and 2 are reached only by kitchen 1, so their 3 customers are stranded. Junction 3 falls back from 6 minutes to 9.

## Understand The Problem

- Each junction depends on one nearest kitchen.
- A junction with no second kitchen is stranded when its kitchen closes.
- If two kitchens tie at a junction, closing one adds 0 minutes there.

> **Note:** Extra minutes can pass 32 bits.

## Coming Up With The Solution

### Example 1: a small fork

Kitchens at A and B. Junction C is 2 minutes from A and 7 from B, with 4 customers. D is 1 minute past C, with 1 customer. Closing A costs `4·5 + 1·5 = 25` extra minutes; nobody is stranded.

**Why this example?** One backup kitchen decides the whole loss.

### Brute force

Close each kitchen and run a shortest path search again. With thousands of kitchens that is thousands of full searches.

### Optimal

Only the nearest and the nearest different kitchen matter. Start Dijkstra from all kitchens with labels (time, kitchen). A junction accepts its first label, then one more from a different kitchen, and ignores the rest. This is enough: if a junction rejects a kitchen, two other kitchens are no farther, and they are just as good for everything behind it. Each junction is expanded at most twice. Then add the customers to `stranded` of the nearest kitchen, or the time difference times customers to its `extra`, and take the maximum.

## Writing The Solution

Read the input, call `worstClosure`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:which-kitchen-closing-hurts-cu-run]]

The time complexity is O((n + m) log(n + m)) and the extra space is O(n + m).

Common mistake: letting the second label come from the same kitchen through another route.

**To remove one source at a time, remember the best two different sources.**
