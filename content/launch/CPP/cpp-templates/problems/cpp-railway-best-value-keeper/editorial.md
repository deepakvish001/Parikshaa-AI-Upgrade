## Problem

**How can one class keep the best item for any type and any meaning of "best"?**

```text
Input      Output
4 5        30 1
1 30       30 1
1 45       101 1
4 101 10   101 1
4 102 10   20 30
6 20
```

30 stays the earliest departure when 45 arrives. Train 102 ties with 101 and does not replace it. The copy takes 20 without touching the original.

## Understand The Problem

- `c(x, best)` true means `x` is strictly better than the best.
- A board can have a comparator that carries data, such as the target platform.

> **Note:** a tie never replaces the best and never counts as a change.

## Coming Up With The Solution

### Example 1: nearest to platform 6

The target is 6. Platform 1 arrives first and becomes the best, one change. Platform 8 is 2 away while 1 is 5 away, so it replaces it, two changes. Platform 4 is also 2 away: the comparator says false, and the board still shows 8.

**Why this example?** the tie shows that the earlier item stays.

### Brute force

Store all items and search the list whenever the best is needed. It gives the same answers but uses memory and time that grow with every item.

### Optimal

One stored item is enough, because an item that loses can never win later. The template takes `T` and `Compare`, and `Compare` defaults to `std::less<T>`, so `Keeper<int>` keeps the smallest with no extra words. The constructor stores the comparator object, so a comparator with data keeps its data, and copying the board copies everything. A count of changes also tells whether the board is empty, so no special starting value is needed.

## Writing The Solution

Make one `Keeper`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: starting with `T()` as the best; positive departures then never beat 0.

**Take the comparator as a template parameter with a default, and keep the object you were given.**
