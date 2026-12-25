## Problem

**Which interface gives every mess plan a common bill and can also add up all the bills?**

```text
Input   Output
2 40    1200
R 30    480
R 12    1680
```

Both students are regular, so both use the default `bill`. The first pays `30 * 40 = 1200` and the second `12 * 40 = 480`. The total is `1680`.

## Understand The Problem

- The default rule charges at least `10` meals for each student on its own.
- A scholar replaces the rule, so the total must use the scholar's own bill.
- The total is called on the name `MessPlan`, not on an object.

> **Note:** the minimum is never applied to the scholar.

## Coming Up With The Solution

### Example 1: a small list with both plans

Take rate `20` with a regular who ate `6` and a scholar who ate `6`. The regular runs the default method: `meals()` gives `6`, which is raised to `10`, so the bill is `200`. The scholar runs its own method and pays `60`. The static method asks each object for its bill and returns `260`.

**Why this example?** the same number of meals gives two different bills, and the total follows both.

### Brute force

Copy the bill code into every class and write a loop in `main` that adds the bills. It works, but a change of the minimum must then be made in many places.

### Optimal

An interface may give a method a body with the word `default`. That body can call the other methods of the interface, here `meals()`, although each class writes them. A class that wants another rule simply overrides it. A `static` method in the interface has no object; it gets the array and calls `p.bill(rate)`, and Java picks the right version for each `p`.

## Writing The Solution

Make one `MessPlan`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: computing the total as `meals * rate` inside the static method, which skips the scholar's rule.

**Put the common rule in a `default` method and let special classes override it.**
