## Problem

**Find out why slopes are wrong when an entry is used more than once, and repair the engine for every tape.**

```text
Input     Output
2         25.000000 10.000000
2         36.000000 24.000000 36.000000
leaf 5
mul 0 0
4
leaf 3
leaf 2
mul 0 1
mul 2 2
```

`x * x` needs two shares of 5. For the product of the middle entry 6 with itself the shares are 6 and 6, and only then may it push 12 on.

## Understand The Problem

- There are two faults. The first replaces a share by the next one.
- The second hides behind it: a middle entry pushes each time it is met.
- On chains and trees neither shows, because each entry has one child.

> **Note:** Comparing with a tiny nudge, as in the first report, needs no knowledge of the engine. It is the best first test of any slope code.

## Coming Up With The Solution

### Example 1: a repair in two steps

`m` is `x + x` at `x` = 1, and the result is `m * m`. Shares for `m` are 2 and 2, so its slope is 4, and `x` gets 4 + 4 = 8. With only the adding repaired, `m` pushes twice and `x` ends with 16.

**Why this example?** It has a repeated leaf and a repeated middle entry, so it shows both faults.

### Brute force

Carry rates forwards for each leaf alone. That is always right and good for checking, but 5,000 lines with 1,000 leaves need 5 million steps.

### Optimal

Write `+=` in all three pushes. Then build the list with every parent before its child, using a stack and a set, and call the pushes from the end of it. An entry is reached only after everything made from it, so its slope is complete, and it pushes once.

## Writing The Solution

Make one `Entry`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Remembering visited entries but pushing at the first meeting. An entry with a short and a long way to the result then pushes before the second share is there.

**Add every share, wait for all of them, push once.**
