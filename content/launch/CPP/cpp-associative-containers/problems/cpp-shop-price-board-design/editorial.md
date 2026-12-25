## Problem

**How do you keep repeated prices for every item and find the best one within a budget?**

```text
Input       Output
8           yes
1 aloo 30   20 30
1 aloo 20   30
1 aloo 30   -1
2 aloo 30   1
3 aloo
4 aloo 30
4 pyaz 50
5
```

`aloo` has `20`, `30`, `30`. Withdrawing `30` removes one of the two, so the highest is still `30`. `pyaz` has no offer, so the answer is `-1` and only one item is counted.

## Understand The Problem

- Equal prices are separate offers.
- "At most the budget" includes the budget itself.
- Questions must not create items.

> **Note:** an item with no offer left has to leave the map.

## Coming Up With The Solution

### Example 1: a budget between two prices

The offers of `chini` are `40`, `45`, `45`, `60`. For budget `50`, `upper_bound(50)` points at `60`; one step back is `45`. For budget `45` it points at `60` again, giving `45`. For budget `39` it is `begin()`, so there is nothing to step back to: `-1`.

**Why this example?** `lower_bound(45)` would have answered `40`.

### Brute force

Keep a list per item and read it for every question. With `30000` offers and `30000` questions that is about nine hundred million steps.

### Optimal

Use `map<string, multiset<int>>`. `post` uses `[]`, the one place where creating is right. The others use `find` on the map. `withdraw` finds one iterator in the set and erases that, then drops the item if its set is empty. `range` reads `begin()` and `rbegin()`. `within` takes the member `upper_bound` and steps back once.

## Writing The Solution

Make one `PriceBoard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: calling `std::upper_bound(s.begin(), s.end(), x)`. It gives the right answer but walks node by node. The member `s.upper_bound(x)` goes down the tree.

**Ask the container, not the free algorithm.**
