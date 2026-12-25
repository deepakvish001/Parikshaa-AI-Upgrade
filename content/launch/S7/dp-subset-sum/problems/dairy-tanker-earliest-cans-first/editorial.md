## Problem

**Among the sets of cans that total `t`, find the one whose sorted can numbers come first in dictionary order.**

```text
Input         Output
6 20          3
9 6 7 5 2 4   1 2 4
```

The cans hold 9, 6, 7, 5, 2 and 4 litres and we need 20. The answer 1 2 4 gives 9 + 6 + 5.

## Understand The Problem

- Cans are whole and used at most once.
- The order compares the can numbers, not the litres.
- Fewer cans is not a goal.

> **Note:** Every can holds at least 1 litre, so once the total reaches `t` no more cans can join. That means no list is a prefix of another.

## Coming Up With The Solution

### Example 1: a case where the first can that fits is a trap

Cans 5, 4, 4 and t = 8. Can 1 fits, but the later cans cannot make 3, so skip it. Can 2 fits, and can 3 can make the other 4, so take it. Then take can 3. The answer is 2 3.

**Why this example?** It shows that fitting is not enough: the rest must still be possible.

### Brute force

Try the sets in dictionary order and stop at the first that totals `t`. If no set works, this looks at all 2^200 of them.

### Optimal

The first number should be as small as possible, so take can 1 whenever some set containing it works, that is, the later cans can make `t - v[1]`. Then decide can 2 the same way with the smaller target. To answer these questions fast, fill the reachable totals from the last can back to the first and keep every row. Then one forward walk builds the list.

## Writing The Solution

Read the input, call `pickCans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dairy-tanker-earliest-cans-fir-run]]

The time complexity is O(n · t) and the extra space is O(n · t) bits.

Common mistake: keeping only one row of totals. It loses which cans come later, and you cannot rebuild the list.

**For the first choice in order, build reachability from the back and decide from the front.**
