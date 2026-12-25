## Problem

**Which generator looks at the sacks one by one and judges each one only when it is asked?**

```text
Input      Output
3 5 50     60
40 60 70   -1
next       -1
limit 80
next
add 90
next
```

40 is skipped and 60 is given. Then the limit becomes 80, 70 is skipped and the list ends, so `-1`. The generator is finished, so the new sack of 90 also gives `-1`.

## Understand The Problem

- The list and `box` are the same objects the program changes later, so you must look at them late.
- `-1` is printed by the program when your generator has nothing more.

> **Note:** do not build a list anywhere, and do not read `box[0]` into a variable at the start.

## Coming Up With The Solution

### Example 1: a limit that changes

Take sacks `5 8 6` and limit 7. The first request walks past 5 and gives 8. Now the limit becomes 6. The next request starts after 8, finds 6, compares it with 6 and gives it. A list built at the start would hold only 8 and would answer `-1`.

**Why this example?** it shows that both the position and the limit are remembered in different ways.

### Brute force

Keep a position by hand and move it forward on each request. It is correct and linear, but it is more code than needed, because Python already keeps the position for you.

### Optimal

Write `(w for w in sacks if w >= box[0])`. Python takes an iterator of the list right away, but checks the condition only while a request is running. So each sack is judged with the limit of that moment, sacks appended before the end are reached, and every sack is read once. After the first `StopIteration` the generator never restarts.

## Writing The Solution

Read the input, call `view`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(1).

Common mistake: using square brackets, which chooses all sacks at once, or saving `box[0]` in a variable.

**Round brackets promise work later, not now.**
