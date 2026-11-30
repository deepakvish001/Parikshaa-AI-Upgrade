## Problem

**There are `n` rooms with a price and a number of seats, and `m` families with a budget and a size. Serve the families from the largest to the smallest, and on equal sizes in the order they wrote. Each family takes the costliest free room with price ≤ budget and seats ≥ size, the smallest room number on a tie, or gets nothing. Print each family's room, or -1, in the order they wrote.**

```
Input:
5 4
3000 4
2500 2
3000 6
1800 3
4200 5
3500 3
5000 5
3000 2
2000 4

Output:
1
5
3
-1
```

The sizes of the families are 3, 5, 2 and 4. So Raghav serves family 2 first (size 5), then family 4 (size 4), then family 1 (size 3), and family 3 (size 2) last. Family 2 needs 5 seats: rooms 3 and 5 are big enough, and it can pay for both, so it takes the costlier room 5 at 4200. Family 4 needs 4 seats: rooms 1 and 3 are big enough, but both cost 3000 and the family has only 2000, so it gets -1. Family 1 needs 3 seats and has 3500: rooms 1, 3 and 4 fit, and the highest price it can pay is 3000, shared by rooms 1 and 3. The smaller number wins, so it gets room 1. Family 3 needs 2 seats and has 3000: rooms 2, 3 and 4 are free and fit, and room 3 at 3000 is the costliest. We print the answers in the order the families wrote: 1, 5, 3, -1.

## Understand The Problem

Let's not jump to code. First let's be sure what is asked.

Break the statement into parts:

- **Rooms.** Room `i` has a price `p_i` and seats `c_i`. Rooms are numbered from 1 in input order.
- **Families.** Family `j` has a budget `b_j` and a size `s_j`. Families are numbered from 1 in input order.
- **Serving order.** The largest family is served first. Families of equal size are served in the order they wrote, so the smaller number goes first. This order is fixed before any room is given out. It depends only on the families.
- **The choice of 1 family.** Look only at rooms that are still free, with `p_i ≤ b_j` (the family can pay) and `c_i ≥ s_j` (everyone gets a bed). Among them take the one with the **largest** price. If several have that price, take the **smallest** room number. If there is no such room, the family gets nothing.
- **A room is used once.** After a family takes a room, nobody else can take it.
- **Output order.** We print 1 line per family in the order they **wrote**, not in the order they were served.

So the work has 2 orders in it: we serve in one order and print in another. Keeping them apart is half of the problem.

The shape of the solution, before we know it:

```
read rooms and families -> sort the families into the serving order -> for each, find the best free room that fits and mark it taken -> store the answer at the family's own index -> print the answers in input order
```

> **Note:** "Largest price ≤ budget" is a **floor** query: the biggest key that is not above `b`. In this chapter that is `prev(upper_bound(b))` in C++ and `floorKey(b)` in Java. The seats condition is the part that makes this problem harder than a plain floor lookup.

### Questions about the input

- How many rooms and families? **Each from 1 to 5 · 10^4.** Checking every room for every family is 2.5 · 10^9 checks. That is too slow. We want about O((n + m) log n).
- How big are the prices and budgets? **From 1 to 10^9.** They fit in a 32-bit `int`, since `int` holds up to 2147483647. We only compare prices, we never add them, so there is no overflow in the main idea.
- How big are seats and sizes? **From 1 to 1000.**
- Can 2 rooms have the same price? **Yes**, and then the smaller number wins. Can 2 families have the same size? **Yes**, and then the one that wrote earlier is served first.
- Can a family find no room? **Yes.** Maybe every room it can pay for is too small, or every room that fits costs too much, or the good rooms were already taken.

### Questions about the output

- How many lines? **Exactly `m`**, 1 per family, in input order.
- What is on a line? A room number from 1 to `n`, or -1.
- Is the answer unique? **Yes.** The serving order is fixed, and each family's choice is fixed by the price rule and the number rule. So every step is forced.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at small cases by hand and see what happens.

**Example 1:** the sample above, with the answers `1 5 3 -1`.

**Why this example?** It has 2 rooms with the same price, 3000: rooms 1 and 3. Family 1 can use both, and the number rule must pick room 1. If a solution picks room 3 instead, family 3 later gets room 1, and the output becomes `3 5 1 -1`. The example also has a family, family 4, that is served 2nd but finds nothing it can pay for.

**Example 2:**

```
3 3
900 2
700 6
800 1
1000 4
850 1
1000 2
```

The answers are `2 3 1`.

**Why this example?** Family 1 has 4 members and 1000 rupees. The costliest room it can pay for is room 1 at 900, but room 1 sleeps only 2. A cheaper room, room 2 at 700, sleeps 6. So the right answer is room 2. A solution that first finds "the costliest room within the budget" and only then checks its seats would give up and print -1. The seats condition is part of the search, not a check after it.

**Example 3:**

```
2 2
500 3
650 1
600 1
600 3
```

The answers are `-1 1`.

**Why this example?** Family 1 wrote first, but family 2 is larger, so family 2 is served first and takes room 1, the only room with 3 seats. Family 1 then has 600 rupees, and room 2 costs 650, so it gets nothing. If we served the families in input order, family 1 would take room 1 and family 2 would get nothing. The serving order changes the answer, and the printing order is still the input order.

What do we notice?

- The serving order is known before we look at any room. We can sort the families once by `(size down, number up)`.
- For 1 family, the rooms it can use must pass 2 tests: price and seats. The price test is a floor query on a sorted container. The seats test is the hard part.
- Here is the key fact. **The sizes in the serving order never go up.** A room with `c ≥ s` for the current family also has `c ≥ s'` for every later family, because `s' ≤ s`. So a room that fits once keeps fitting for the rest of the run.

That last fact is what turns this into a problem for the tools of this chapter. But first let's build a slow solution that we fully trust.

### Brute force

Serve the families in the serving order. For each family, walk over all rooms and keep the best free room that fits.

```
order = families sorted by (size down, number up)
taken = all false
for j in order:
    best = none
    for i in 1 .. n:
        if not taken[i] and c[i] >= s[j] and p[i] <= b[j]:
            if best is none or p[i] > p[best]:
                best = i
    if best is none: ans[j] = -1
    else: taken[best] = true; ans[j] = best
print ans[1], ans[2], ..., ans[m]
```

Why is it correct? It follows the statement word for word. The outer loop serves the families in the right order. The inner loop looks at every room, skips taken ones, and checks both conditions. The test `p[i] > p[best]` uses a strict `>`, and `i` goes from small to big, so on equal prices the smallest number stays. The answer is stored at index `j`, so the printing order is the input order.

How fast is it? The inner loop runs `n` times for each of the `m` families: `n · m` checks. With `n = m = 5 · 10^4` that is 2.5 · 10^9 checks. Our C++ version of it runs for about 9 seconds on such a test. We keep it as the checker for small tests.

### Optimal

We use the key fact. Sort the families into the serving order, and sort the rooms by seats, **largest first**. Then walk the families and keep a pointer into the sorted rooms.

Before we serve a family of size `s`, we **open** every room that has `c ≥ s` and was not opened yet. Since the rooms are sorted by seats from large to small, these are the next rooms after the pointer, and the pointer only moves forward. An open room stays open until a family takes it.

**The open set is exactly right.** Let's prove it. When we serve a family of size `s`:

- Every open room has `c ≥ s`. It was opened for some earlier family of size `s0 ≥ s`, with `c ≥ s0 ≥ s`, or it was opened just now with `c ≥ s`.
- Every room with `c ≥ s` that is still free is open. The pointer stops only at the first room with `c < s`. All rooms before it have `c ≥ s`, and all of them were opened at some point. If one of them is no longer open, it was taken.

So the open set is "the free rooms that fit this family". The seats condition is gone. What is left is: **among the open rooms, the largest price ≤ `b`, and on that price the smallest number.** That is a floor query on a sorted container.

**The tie trick: store `(price, -number)`.** In C++ we keep the open rooms in a `set<pair<int, int>>`. Pairs are sorted by the first value, then by the second. If we store `(price, number)`, the rooms with the same price are sorted with the **largest** number last. We want the smallest number to be the one we find. So we store `(price, -number)`: on equal prices, a smaller number gives a larger `-number`, so the smallest number now comes **last** in its price group.

Now the floor query. We want the last pair that is `≤ (b, +∞)`. In C++:

```cpp
auto it = open.upper_bound({b, INT_MAX});   // first pair > (b, INT_MAX)
if (it == open.begin()) answer = -1;          // no pair <= (b, INT_MAX)
else { --it; answer = -it->second; open.erase(it); }
```

Why `(b, INT_MAX)`? Every pair with price `≤ b` is smaller than `(b, INT_MAX)`, because its price is smaller, or its price is `b` and its 2nd value `-number` is at most -1. Every pair with price `> b` is bigger. So `upper_bound` points at the first room that costs too much, and the pair just before it is the last affordable one. That pair has the largest price ≤ `b`, and inside that price it is the last one, which is the smallest number. Exactly the room we want.

Let's run Example 1. Rooms by seats from large to small: room 3 (6), room 5 (5), room 1 (4), room 4 (3), room 2 (2). Families in serving order: 2, 4, 1, 3.

- Family 2, size 5, budget 5000. Open room 3 `(3000, -3)` and room 5 `(4200, -5)`. The last pair ≤ `(5000, INT_MAX)` is `(4200, -5)`: room 5. Remove it. The set is `{(3000, -3)}`.
- Family 4, size 4, budget 2000. Open room 1 `(3000, -1)`. The set is `{(3000, -3), (3000, -1)}`. No pair is ≤ `(2000, INT_MAX)`, so `upper_bound` returns `begin()`: -1.
- Family 1, size 3, budget 3500. Open room 4 `(1800, -4)`. The set is `{(1800, -4), (3000, -3), (3000, -1)}`. The last pair ≤ `(3500, INT_MAX)` is `(3000, -1)`: room 1. Remove it.
- Family 3, size 2, budget 3000. Open room 2 `(2500, -2)`. The set is `{(1800, -4), (2500, -2), (3000, -3)}`. The last pair ≤ `(3000, INT_MAX)` is `(3000, -3)`: room 3.

We store each answer at the family's own index: `ans[1] = 1`, `ans[2] = 5`, `ans[3] = 3`, `ans[4] = -1`. We print `1 5 3 -1`. Correct.

**Why is it correct?** At each family, the open set holds exactly the free rooms that fit, as we proved. The floor query returns, among those, the largest price ≤ `b` and the smallest number on that price. That is the statement's rule. We remove the room, so it is never given twice. The families are served in the statement's order. So every step makes the same choice as the brute force, and the answers are the same.

**How fast is it?** Sorting the rooms and the families costs O(n log n + m log m). Each room is opened at most once: O(n log n) for the inserts. Each family does 1 `upper_bound` and at most 1 erase: O(m log n). In total O((n + m) log n), about 10^5 · 16 ≈ 1.6 · 10^6 tree steps for the largest tests.

**C++: `set<pair<int, int>>`, `upper_bound` and `prev`.** We covered the code above. 3 details:

- Check `it == open.begin()` **before** `--it`. Moving back from `begin()` is undefined behaviour.
- `INT_MAX` needs `<climits>`, which `<bits/stdc++.h>` already includes.
- Erasing with the iterator, `open.erase(it)`, removes exactly that room. Each pair is unique, because the room number is part of it, so a `set` is enough here. We do not need a `multiset`.

**Java: `TreeMap<Integer, TreeSet<Integer>>`.** Java has no pair type with a built-in order. One clean way is a map from price to the set of open room numbers at that price:

```java
TreeMap<Integer, TreeSet<Integer>> open = new TreeMap<>();
open.computeIfAbsent(price, key -> new TreeSet<>()).add(room);   // open a room
Integer best = open.floorKey(b);                                 // largest price <= b, or null
if (best == null) answer = -1;
else {
    TreeSet<Integer> rooms = open.get(best);
    answer = rooms.pollFirst();                                  // smallest number at that price
    if (rooms.isEmpty()) open.remove(best);
}
```

`floorKey(b)` returns the largest key ≤ `b`, or `null` when there is none. We compare it with `null` before we unbox it to an `int`. `pollFirst()` removes and returns the smallest number in the set. When a price has no open rooms left, we remove its key, so `floorKey` never returns an empty price.

Another way in Java packs both values into 1 `long`: `price * 100000 + (99999 - number)`, kept in a `TreeSet<Long>`. Then `floor(b * 100000 + 99999)` finds the room. This works, but notice the size: `10^9 · 10^5 = 10^14`, far above the `int` limit. In C++ it must be `long long`, and in Java `long`, with the multiplication done in that type (`1L * price * 100000`). The map of sets avoids this risk completely.

> **Note:** Whenever you pack 2 numbers into 1 key, check the largest value of the packed key. Here 10^14 needs 64 bits. Writing `price * 100000` with `int` operands overflows before the result is stored in a `long`.

**Python: a Fenwick tree over sorted slots.** Python has no sorted set in the standard library, but here we can prepare everything in advance. We sort the rooms once by `(price, -number)` and give room `order[k]` the slot `k`. A Fenwick tree marks which slots are open. For a budget `b`, `bisect_right(keys, b)` tells how many slots have a price ≤ `b`. If `have` of those are open, the room we want is the `have`-th open slot: the last open one among them. A walk down the Fenwick tree finds it in O(log n). Opening a room adds 1 at its slot, and taking it subtracts 1.

**C and JavaScript** use the same Fenwick idea as Python, with arrays sorted by `qsort` and `Array.prototype.sort`.

### The tempting wrong turns

**Wrong turn 1: check the seats after the floor query.** It is tempting to put every room into the set at the start, ask for the floor of `b`, and only then check the seats of the room found:

```cpp
// every room is in the set from the start
--it;
int room = -it->second;
if (c[room - 1] < s[j]) { ans[j] = -1; continue; }   // gives up too early
```

**But this gives the wrong answer!** In Example 2, family 1 (size 4, budget 1000) finds room 1 at 900, the costliest room it can pay for. Room 1 sleeps 2, so this code prints -1. But room 2 at 700 sleeps 6 and is free. The correct answer is room 2. Stepping back to cheaper rooms until one fits gives the right answer, but it can step over many small rooms for every family, which brings back the O(n · m) cost. The sweep removes the small rooms from the set before we ever query it.

**Wrong turn 2: store `(price, number)`.** Without the minus sign, the last pair of a price group has the **largest** number. In Example 1, family 1 then gets room 3 instead of room 1, and family 3 gets room 1. The output is `3 5 1 -1`. The fix is `(price, -number)`, or a map of sets with `first()`.

**Wrong turn 3: a `TreeMap<Integer, Integer>` from price to room in Java.** It looks natural: `open.put(price, room)` and `floorKey(b)`. But a map holds 1 value per key. When a 2nd room with the same price is opened, `put` replaces the 1st one, and that room is lost for good. In Example 1, rooms 1 and 3 both cost 3000, and the code loses room 3: family 3 then gets room 2 at 2500 instead of room 3. The value must be a **set** of rooms.

**Wrong turn 4: serve the families in input order.** It is easy to skim past the serving rule. In Example 3 that would give family 1 room 1 and leave family 2 with nothing: `1 -1` instead of `-1 1`. Always sort the families first, and store each answer at the family's original index.

**Wrong turn 5: `lower_bound` with the wrong pair.** If you write `lower_bound({b, INT_MIN})` and step back, you find the last pair `< (b, INT_MIN)`, which skips every room that costs **exactly** `b`. A family with 700 rupees would miss a room at 700. The condition is price ≤ budget, so the bound must let price `b` in: `upper_bound({b, INT_MAX})`.

**Wrong turn 6: scan every room for every family.** This is the brute force: correct, but 2.5 · 10^9 checks on the largest tests.

## Writing The Solution

The plan is clear, so the code is short. Sanity checks first:

- Are the families sorted by size **down**, and on equal sizes by number **up**?
- Are the rooms sorted by seats **down**, with a pointer that only moves forward?
- Is every room with `c ≥ s` opened **before** the family of size `s` is served?
- Does the key put the smallest number last on equal prices: `(price, -number)`?
- Does the query let a price equal to the budget in: `upper_bound({b, INT_MAX})`, or `floorKey(b)`?
- Is `begin()` checked before `--it`, and `null` checked before unboxing in Java?
- Is the answer stored at the family's own index and printed in input order?

[[code-tabs]]

The C++ and Java code match line by line: read, sort 2 index arrays, then 1 loop over the families in serving order with an inner `while` that opens rooms, 1 floor query, and 1 erase. C++ keeps a `set<pair<int, int>>` and reads with `cin` after `sync_with_stdio(false)`. Java keeps a `TreeMap<Integer, TreeSet<Integer>>` and reads bytes with a small `DataInputStream` parser. Python, C and JavaScript use the sorted slots and the Fenwick tree.

> **Note:** In Java, sorting an `Integer[]` of indices with a comparator is fine for 5 · 10^4 items. Write the comparator with `Integer.compare(a, b)` rather than `a - b`. Here the values are small, but `a - b` overflows when the values can be large, and then the sort order is wrong.

## Testing / Reflection

Let's run the Python reference on a small case: 3 rooms (400 rupees with 2 seats, 650 with 4, 400 with 3) and 4 families (700 with 3 members, 500 with 1, 600 with 2, 300 with 1). Watch which rooms open before each family and which room it takes.

[[visual:rooms-dry-run]]

Family 1 has 3 members, so it is served first. Rooms 2 and 3 have enough seats and open. The costliest one it can pay for is room 2 at 650. Family 3 has 2 members: room 1 opens too. Rooms 1 and 3 both cost 400, and the smaller number wins, so family 3 gets room 1. Family 2 has 1 member and takes room 3 at 400. Family 4 has 300 rupees, and no open room is left, so it gets -1. The answers in input order are `2 3 1 -1`.

**Time complexity:** O((n + m) log n), plus O(m log m) to sort the families. Each room is opened once and taken at most once, and each family does 1 floor query. For `n = m = 5 · 10^4` that is about 1.6 · 10^6 tree steps. The brute force needs 2.5 · 10^9.

**Space complexity:** O(n + m) for the arrays, the 2 orders and the open set.

Interesting observations:

- **2 conditions, 1 container.** A sorted container answers 1 condition (price) well. We removed the 2nd condition (seats) by choosing the order of the work: when the sizes only go down, the set of fitting rooms only grows, so a sweep can keep it.
- **Serve in one order, print in another.** Sorting indices, not the families themselves, keeps the original number of each family, so storing `ans[j]` is easy.
- **Tie rules can live in the key.** `(price, -number)` turns "largest price, then smallest number" into "the last pair". The same trick works for many "largest A, then smallest B" rules.
- **Only compare, never add.** Prices up to 10^9 fit in `int` because we only compare them. The moment you pack them into 1 key, you need 64 bits.

How we tested it:

- The brute force, which serves the families in order and scans every room, checked every small test.
- Edge tests have a budget equal to a price, seats equal to a size, all rooms at 1 price, and families of equal size that want the same room.
- Tests where the costliest rooms are small catch the code that checks the seats only after the floor query.
- Tests with only 2 to 5 different prices make many ties, which catch `(price, number)` and the Java map that keeps 1 room per price.
- Tests where the last family to write is the largest check the serving order.
- Tests with many more families than rooms check long runs of -1.
- Tests with prices near 10^9 check the limits.
- Tests with 5 · 10^4 rooms and 5 · 10^4 families make the scan of every room run out of time.

Common mistakes:

- Checking the seats only of the room the floor query found.
- Storing `(price, number)`, so the largest number wins a tie.
- Keeping 1 room per price in a Java `TreeMap`.
- Serving the families in input order, or printing them in serving order.
- Missing a room priced exactly at the budget with the wrong bound.
- Moving `--it` from `begin()`, or unboxing a `null` from `floorKey`.
- Packing price and number into an `int` key, which overflows.

Related problems in this chapter: `greedy-price-match` (match each buyer with a sorted set of prices and remove what is used) and `floor-price-lookup` (the plain floor query: the largest key ≤ x).

Interview follow-ups:

- **What if each family wants the cheapest room that fits, not the costliest?** Use the other end of the set. Every open room already fits the seats, so the first pair, `open.begin()`, has the smallest price, and we only check that it is ≤ `b`. For the smallest number on a tie, the key is then `(price, number)`. If a family also has a lowest price it will accept, `a_j`, use the ceiling query `lower_bound({a_j, INT_MIN})` and check that it is ≤ `b_j`.
- **What if the families must be served in input order, with no size rule?** Then the fitting rooms do not only grow, and the sweep fails. One way is a segment tree over the rooms sorted by price, where each node keeps the largest seat count among its open rooms. Then you can walk to the costliest affordable room with enough seats in O(log n). That is a topic for a later chapter.
- **What if a family leaves and its room becomes free again?** Insert the room back into the open set. The open set stays correct, because the room still fits every later family.
- **What if a family of size `s` can take up to 2 rooms whose seats add up to `s`?** That is a much harder matching question. The greedy rule no longer gives a unique answer, and a different method is needed.
- **What if prices can be equal and we want the largest number on a tie?** Store `(price, number)`. The wrong turn becomes the right answer, which shows how much the key decides.

**Revision card:** sort the families by (size down, number up) and the rooms by seats down; before each family, open every room with `c ≥ s`; open rooms in a `set` of `(price, -number)`; the answer is `prev(upper_bound({b, INT_MAX}))`, or -1 if that is `begin()`; Java: `TreeMap` price → `TreeSet`, `floorKey(b)`, `pollFirst()`; erase it; store at the family's index; O((n + m) log n).

**When the sizes only go down, the rooms that fit only grow: open them in a sweep, and each family's choice becomes 1 floor query on a sorted set.**
