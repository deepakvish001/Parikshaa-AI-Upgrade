## Problem

**How do we write one board that works for pumpkins, for any produce, and gives its entries to wider lists?**

```text
Input             Output
2 5               yes
pumpkin ram 5     yes
pumpkin sita 5    no
pumpkin gopal 5   yes
pumpkin meena 9   meena:9 ram:5
show p
```

The board has two places. `ram` and `sita` fill them. `gopal` ties with both and is the newest, so he falls off at once. `meena` is heavier, goes first and `sita` leaves.

## Understand The Problem

- The order is by weight only, so equal weights are real ties.
- `copyTo` is called with a `List<Object>` and with a `List<Pumpkin>`.
- `addAll` receives a list of pumpkins on a board of `Produce`.

> **Note:** `merge` adds the same pumpkins again; the board does not remove duplicates.

## Coming Up With The Solution

### Example 1: a tie at the last place

Take `k = 2` and entries of weight 8 and then 6. A third entry of weight 6 arrives. We pass every entry that is at least 6, so the insert place is index 2. The list has three, we cut the last one, and it is the newcomer: the answer is `no`.

**Why this example?** passing equal entries is what keeps the older one ahead.

### Brute force

Append, sort the whole list with a stable sort, cut to `k`. With `k` at most 10 and 2000 operations it is fast, and it keeps ties in arrival order.

### Optimal

Keep an `ArrayList` sorted best first. To add, move `at` forward while `rows.get(at).compareTo(x) >= 0`, insert there and remove the last entry if the size passes `k`. The entry stayed if `at < k`. The bound `Comparable<? super T>` is needed because `Pumpkin` compares as a `Produce`; `? extends T` lets `addAll` read from a narrower list and `? super T` lets `copyTo` write into a wider one.

## Writing The Solution

Make one `Board`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * k) and the extra space is O(k).

Common mistake: using `> 0` in the loop, which puts a new entry ahead of equal old ones; or walking a `PriorityQueue` and expecting sorted order.

**Producers use extends, consumers use super.**
