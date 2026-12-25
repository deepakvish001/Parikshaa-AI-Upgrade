## Problem

**Split c into the two counters' strings so that neighbouring letters change counter as few times as possible.**

```text
Input   Output
ab      3
cd
acbd
```

In the first sample c is acbd, so a must take the a and the b, and b the c and the d. The counters alternate, which gives 3 changes.

## Understand The Problem

- Both `a` and `b` keep their own order inside `c`.
- A change is counted between two neighbouring letters of `c`.
- If no split exists, the answer is `-1`.

> **Note:** Having the right number of every letter is not enough; the order matters.

## Coming Up With The Solution

### Example 1: staying put is a trap

Take a = ab, b = ac and c = acab. The first a could come from either counter. If it comes from a, the next letter c is neither b nor a, so it fails. So it comes from b, together with c, and then a, b come from counter a. Only 1 change.

**Why this example?** A greedy that picks a counter and stays on it picks wrong here, so it shows why both choices must be kept.

### Brute force

Choose which positions of c belong to the first counter, check both strings and count the changes. The number of choices grows like 2 to the power 2000.

### Optimal

After i letters of a and j letters of b exactly the first i + j letters of c are used. The next letter costs 1 only if its counter differs from the last one. So keep two values for each (i, j): best when the last letter is from a, and best when it is from b. Each follows from its previous cell, plus 1 when it switches. One row of each is enough.

## Writing The Solution

Read the input, call `fewestSwitches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-counters-one-log-fewest-sw-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: keeping one value per cell, which loses the second counter when two choices tie.

**When the cost depends on the previous choice, put that choice into the state.**
