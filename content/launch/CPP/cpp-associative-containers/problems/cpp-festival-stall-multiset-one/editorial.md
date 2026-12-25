## Problem

**How do you remove exactly one box of a given weight from a `multiset`, and do nothing when there is none?**

```text
Input   Output
5       1
1 250   2
1 250   3
1 500   yes 2 1
2 250   no 2 0
2 100
```

The counter holds 250, 250 and 500. Selling a 250 g box leaves three minus one, so two boxes, and one of them still weighs 250 g. No box weighs 100 g, so the last step only says `no`.

## Understand The Problem

- Kind `1` always adds a box, even when the same weight is there already.
- Kind `2` must remove one box at most, and only of exactly that weight.

> **Note:** a box of a near weight is not a replacement.

## Coming Up With The Solution

### Example 1: three equal boxes

The counter holds 40, 40, 40 and 70. A customer asks for 40. `find(40)` points at one of the three copies, and erasing that iterator leaves 40, 40, 70. A customer asks for 55. `find(55)` returns `end()`, so the function returns `false` and the counter stays as it was.

**Why this example?** equal values are separate items in a `multiset`, and an iterator names one of them.

### Brute force

Keep the boxes in a list. To sell, walk the list until a box of weight `w` appears and remove it. It is correct, but each sale may look at every box. With `2000` steps this is still fine; with far more it is slow.

### Optimal

A `multiset` keeps its values sorted. `find(w)` reaches one copy in `O(log n)` steps. If the result is `end()`, no such box exists. Otherwise `erase(it)` removes that single element. The value form `erase(w)` removes all equal values, so it is the wrong tool here.

## Writing The Solution

Read the input, call `sellOne`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * (log n + c)) and the extra space is O(n).

Common mistake: writing `stall.erase(w)`, which empties the counter of that weight, or erasing the result of `find` without comparing it with `end()`.

**Erase an iterator to remove one, erase a value to remove all.**
