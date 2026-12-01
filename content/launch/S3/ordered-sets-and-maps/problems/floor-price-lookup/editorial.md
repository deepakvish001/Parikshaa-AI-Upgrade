## Problem

**A shop has `n` items with prices. Then `q` customers each say a budget. For each budget, print the largest price that is at most the budget, or `NONE` if every item costs more.**

```
Input:
6 5
250 80 499 120 80 999
300 79 1000 120 500

Output:
250
NONE
999
120
499
```

A budget of 300 buys at most the 250 item. A budget of 79 is below the cheapest item, 80.

## Understand The Problem

Let's read slowly and ask questions before we write anything.

> **Note:** "At most the budget" means **less than or equal to**. A budget of exactly 120 can buy the 120 item. This is the floor of the budget among the prices.

Break the statement into parts:

- **The prices** never change. 2 items may have the same price.
- **Each budget** asks: among the prices `≤ b`, which is the largest?
- **No price fits** when every price is bigger than `b`. Then print `NONE`.

The shape of the solution:

```
prices -> a sorted set -> for each budget, step to the last price <= b
```

### Questions about the input

- How many prices and budgets? **1 to 4 · 10^4 each.**
- How big are they? **1 to 10^9.** That fits in a 32-bit `int`, and we only compare values, never add them.
- Are the prices sorted? **No.** They come in shop order.

### Questions about the output

- One line per budget, in the order of the budgets: a price, or the word `NONE`.

## Coming Up With The Solution

Let's answer some budgets by hand.

**Example 1:** the sample above → `250`, `NONE`, `999`, `120`, `499`.

**Why this example?** It has a budget between 2 prices (300), a budget below everything (79), a budget above everything (1000) and a budget equal to a price (120).

**Example 2:** prices `1000000000`, budgets `999999999` and `1000000000` → `NONE`, `1000000000`.

**Why this example?** It is the largest value, and it checks `≤` against `<`. A budget 1 rupee short gets nothing.

**Example 3:** prices `5 5 5`, budgets `4 5 6` → `NONE`, `5`, `5`.

**Why this example?** All items cost the same. Repeats do not matter: we only need to know which prices exist.

Observations:

- If the prices were sorted, the answer would be the price just before the first price `> b`.
- A sorted set gives us that step directly, in O(log n) per budget.

### Brute force

For each budget, look at every price and keep the largest one that fits.

```
for each budget b:
    best = NONE
    for each price x:
        if x <= b and x > best: best = x
    print best
```

This is correct, but it costs O(n · q). At the limits that is 4 · 10^4 · 4 · 10^4 = 1.6 · 10^9 comparisons. In Python that takes minutes, not seconds.

### Optimal

Put the prices in an ordered set once, then ask it for the floor of each budget.

```
shelf = ordered set of all prices
for each budget b:
    f = the largest element <= b in shelf
    print f, or NONE if there is none
```

Building the set is O(n log n), and each question is O(log n). The whole program is O((n + q) log n).

The 2 languages spell "floor" very differently.

- **Java:** `TreeSet<Integer>` has `floor(b)` (largest `≤ b`), `lower(b)` (largest `< b`), `ceiling(b)` (smallest `≥ b`) and `higher(b)` (smallest `> b`). Each returns an `Integer`, and **`null`** when no such element exists.
- **C++:** `set<int>` has only 2 searches. `lower_bound(b)` is the first element `≥ b`, and `upper_bound(b)` is the first element `> b`. Both return an iterator, and `end()` when there is none. The floor is the element just **before** `upper_bound(b)`. If `upper_bound(b)` is `begin()`, nothing fits.

```
auto it = shelf.upper_bound(b);
if (it == shelf.begin()) NONE; else answer = *prev(it);
```

Check it on the sample. The set is 80, 120, 250, 499, 999. For the budget 300, `upper_bound(300)` points at 499, and 1 step back is 250. For 120, `upper_bound(120)` skips the 120 itself and points at 250, so 1 step back is 120: equal prices fit. For 79, `upper_bound(79)` is already `begin()`, so we print `NONE` without stepping back.

Now the tempting wrong turn. The name `lower_bound` sounds like "the bound below b", so a student writes `*shelf.lower_bound(b)`. **But this gives the wrong answer!** `lower_bound` goes **up**: it is the first price `≥ b`. For the budget 300 it returns 499, an item the customer cannot pay for. For 1000 it returns `end()`, and the program prints `NONE` where 999 was right.

> **Note:** In C++, `lower_bound` is Java's `ceiling`, and `upper_bound` is Java's `higher`. To get Java's `floor`, take `upper_bound` and step 1 back. To get Java's `lower`, take `lower_bound` and step 1 back. Always check `begin()` before stepping back.

The second wrong turn is in Java. `floor` returns an `Integer`, and a student writes `int best = shelf.floor(b);`. This compiles, because Java unboxes the `Integer` into an `int` by itself. When the budget is 79, `floor` returns `null`, and unboxing `null` throws a `NullPointerException`. The program crashes with a runtime error on the first sample.

> **Note:** Keep the result of `floor`, `ceiling`, `lower` and `higher` in an `Integer`, compare it with `null`, and only then use it as a number. The same holds for `TreeMap.floorKey` and its friends.

## Writing The Solution

Sanity checks first:

- Does a budget equal to a price get that price?
- Does a budget below the cheapest price print `NONE`, with no crash?
- Does a budget above the most expensive price get the most expensive one?

[[code-tabs]]

C++ uses `set<int>` with `upper_bound` and `prev`. Java uses `TreeSet<Integer>` with `floor` and a `null` check. Python and JavaScript have no sorted set, but the prices never change, so a sorted list with a binary search does the same job: Python's `bisect_right(prices, b)` counts the prices `≤ b`. C sorts with `qsort` and writes the same binary search by hand.

## Testing / Reflection

Let's run the code on the first sample. The set holds 5 different prices: 80, 120, 250, 499 and 999.

[[visual:floor-price-dry-run]]

**Time complexity:** O((n + q) log n): n inserts to build the set, then 1 search per budget. The brute force was O(n · q).

**Space complexity:** O(n) for the set.

Interesting observations:

- **A sorted set answers "nearest" questions, not only "is it there?".** A hash set cannot find the largest price below 300 without looking at everything.
- **Every neighbour search is lower_bound or upper_bound, maybe with 1 step back.** Learn the 4 Java names and their C++ forms as one table.
- **Java's null is the "nothing found" signal.** Treat it like C++'s `end()`: check it before you use the value.

Common mistakes:

- Using `lower_bound` (≥) when the question asks for ≤.
- Stepping back from `begin()`, which is undefined behaviour in C++.
- Unboxing a `null` from `floor` into an `int`, which throws a `NullPointerException`.

Related problems in this chapter: `next-free-seat` (the ceiling, with seats removed as they are taken) and `closest-value-queries` (floor and ceiling together, to find the nearest value).

Interview follow-ups:

- **What if the shop adds and removes items between customers?** Keep the `TreeSet` / `set` and call `add` / `insert` and `remove` / `erase`. Each change is O(log n), so a sorted list is no longer enough, but the set still is.
- **What if the customer wants the cheapest item that costs at least the budget?** That is `ceiling(b)` in Java and `lower_bound(b)` in C++, with no step back.

**Revision card:** largest price `≤ b`: Java `TreeSet.floor(b)` with a `null` check, C++ `prev(upper_bound(b))` unless it is `begin()`. O((n + q) log n). `lower_bound` gives `≥` (WA), `int x = floor(b)` crashes on `null` (RE), a scan per budget is O(n · q) (TLE).

**Floor is upper_bound and 1 step back, and Java's null means "none".**
