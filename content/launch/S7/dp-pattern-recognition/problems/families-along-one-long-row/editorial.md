## Problem

**Seat the guests in order under the two neighbour rules with the least total distance.**

```text
Input   Output
4 3     2
1 1 2
2 2 3
```

The pair takes chairs 1 and 2, chair 3 stays empty, and the last guest takes chair 4. The total is 2.

## Understand The Problem

- The order of guests never changes.
- Same family means touching chairs; different family means a gap.
- The rule looks only at two neighbours in the order.

> **Note:** A family number that comes back later is just another neighbour pair; only adjacent guests matter.

## Coming Up With The Solution

### Example 1: two strangers who both like chair 2

With 4 chairs, the first can take chair 1 and the second chair 3, total 1 + 1 = 2. Or the first takes chair 2 and the second chair 4, total 0 + 2 = 2. The answer is 2.

**Why this example?** It shows that the first guest's wish cannot be decided alone.

### Brute force

Try every set of m chairs out of n and check the rules. The number of sets grows far too fast.

### Optimal

When you seat guest j, only the chair of guest j − 1 matters. Keep a row of the best totals by chair. If guest j is in the same family, the value on chair c comes from chair c − 1. Otherwise it comes from the smallest value on chairs 1 to c − 2. As c grows, that minimum is updated with one new chair each time. Add the distance of chair c.

## Writing The Solution

Read the input, call `seatGuests`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:families-along-one-long-row-run]]

The time complexity is O(n · m) and the extra space is O(n).

Common mistake: seating each guest greedily on the nearest free chair. Later guests then get pushed to the end or off the row.

**When a choice depends on a minimum over a growing prefix, carry that minimum along.**
