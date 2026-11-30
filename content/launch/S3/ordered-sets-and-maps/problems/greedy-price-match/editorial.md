## Problem

**Keep a bag of gift card values, and for each customer with budget `b` hand out and remove the most valuable card that costs at most `b`, or print `-1`.**

```
Input:
6 5
500 200 800 200 1000 350
600 200 199 1000 250

Output:
500
200
-1
1000
200
```

In sorted order the counter holds 200, 200, 350, 500, 800 and 1000. The 1st customer can spend 600, and the best card at or below 600 is 500. The 2nd can spend 200 and gets 1 of the 2 cards of 200. The 3rd can spend only 199, and every card costs more, so -1. The 4th can spend 1000 and gets the card of 1000. The 5th can spend 250 and gets the 2nd card of 200, because 350 is too much.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **The counter is a bag, not a set.** 2 cards can have the same value, and both can be given away. So the counter must remember copies.
- **"At most `b`" includes `b` itself.** A customer with 200 can take a card of exactly 200.
- **The rule picks the most valuable card that fits.** Not the cheapest, not the closest to `b` from above. The largest value that is still `≤ b`.
- **A given card leaves for good.** Later customers cannot get it.
- **`-1` changes nothing.** If no card fits, the customer goes away and the counter stays the same.
- **The order of customers matters.** A small budget early can take a card that a later customer wanted. We do not plan anything. We just follow the rule, 1 customer at a time.

The shape of the solution, before we know it:

```
read the cards -> put them in a sorted bag -> for each budget: find the largest card <= b, remove 1 copy -> print
```

> **Note:** The rule already tells us what to do for each customer. There is nothing to choose and nothing to optimise. The only hard part is speed: finding "the largest card `≤ b`" and removing it fast, again and again, while the bag changes.

### Questions about the input

- How many cards and customers? **Each up to 6 · 10^4.**
- How big is a value or a budget? **From 1 to 10^6.** An `int` holds that easily. We only compare values; we never add them up, so nothing can overflow.
- How many copies can a value have? **Up to `n`.** A test can have thousands of cards with the same value.

### Questions about the output

- How many lines? **Exactly `m`, 1 per customer**, in the order they arrive.
- What can a line be? A card value from 1 to 10^6, or `-1`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** cards 500, 200, 800, 200, 1000, 350 and budgets 600, 200, 199, 1000, 250 → `500 200 -1 1000 200`.

**Why this example?** It has a budget between 2 cards (600 lies between 500 and 800), a budget equal to a card (200), a budget below every card (199), the largest card, and a 2nd copy of 200 that is used later. A solution that takes the first card at least `b` gives 800 to the 1st customer, which is above the budget.

**Example 2:** cards 300, 300, 300 and budgets 300, 300, 300, 300 → `300 300 300 -1`.

**Why this example?** 3 cards share 1 value. Each customer must take exactly 1 copy, so 3 customers are served and the 4th finds nothing. A set keeps only 1 card of 300, and a multiset that removes by value throws away all 3 at once. Both print `300 -1 -1 -1`.

**Example 3:** 1 card of 1000000 and budgets 999999, 1000000 → `-1 1000000`.

**Why this example?** It uses the largest value. The 1st budget is 1 rupee short, so the customer gets -1 and the card stays. The 2nd budget matches it exactly and takes it. A solution that removes a card even on -1, or that uses "strictly less than `b`", fails here.

What did we do by hand? We kept the cards in sorted order. For each budget we put a finger at the place where `b` would go, and moved left to the nearest card. That card is the answer. Then we crossed out exactly that 1 card.

Observations:

- The answer for a budget `b` is the largest value `≤ b`. In sorted order, it sits just to the left of the place where `b` would be inserted after any cards equal to `b`.
- After a card is taken, it must vanish from the bag, but only 1 copy of its value vanishes.
- So we need a container that keeps values sorted, keeps copies, finds the largest value `≤ b` fast, and removes 1 copy fast.

### Brute force

Let's first write something we are sure is correct. Keep every card in a plain list.

```
cards = list of all values
for each budget b:
    best = the largest value in cards that is <= b, or none
    if none: print -1
    else: print best, remove 1 copy of best from cards
```

This is clearly correct, because it looks at every card that is still there. But each customer walks the whole list. With 6 · 10^4 customers and 6 · 10^4 cards, that is up to `6 · 10^4 · 6 · 10^4 = 3.6 · 10^9` checks. Our C++ version of it took about 11 seconds on the largest tests. We keep the Python brute only as a checker for small tests.

A natural next idea is to sort the cards once and binary search for `b` in the sorted array. Finding becomes O(log n). But removing a card from the middle of an array moves every card after it. 6 · 10^4 removals of up to 6 · 10^4 moves each is again far too much. We need a structure that also removes in O(log n). That is exactly what the chapter gives us.

In C++ the sorted bag is `multiset<int>`. The search we want is "largest value `≤ b`". C++ has 2 search calls, `lower_bound` and `upper_bound`, and the names make it easy to grab the wrong one. Someone thinks "`lower_bound(b)` finds the card for budget `b`" and writes:

```cpp
auto it = cards.lower_bound(b);   // first card >= b
if (it == cards.end()) answer = -1;
else answer = *it;
```

Let's try it on Example 1. The 1st budget is 600. `lower_bound(600)` is the first card at least 600, which is 800. The customer gets 800. **But this gives the wrong answer!** 800 is above the budget. `lower_bound` searches upwards: it gives the first value **at least** `b`. We want the last value **at most** `b`, which is on the other side.

> **Note:** For sorted values, remember 3 searches. `lower_bound(b)` is the first value `≥ b`. `upper_bound(b)` is the first value `> b`. The largest value `≤ b` (the "floor") is the element just before `upper_bound(b)`, if that is not `begin()`. Java names the floor directly: `floorKey(b)` for a `TreeMap`, `floor(b)` for a `TreeSet`.

There is a second version of the same mistake that looks smarter. Take `lower_bound(b)` and step back 1. That gives the largest value **strictly less** than `b`. On Example 1, the 2nd customer with budget 200 then finds `lower_bound(200)` at the first 200, which is `begin()`, so there is nothing before it and the answer is -1. The right answer is 200. Stepping back is right, but only from `upper_bound`.

### Optimal

Now the plan, with the right search:

```
cards = multiset of all values
for each budget b:
    it = cards.upper_bound(b)        # first card > b
    if it == cards.begin(): print -1
    else:
        it = it - 1                  # the largest card <= b
        print *it
        cards.erase(it)              # remove exactly this 1 card
```

Why is this correct? We keep 1 rule true: "the multiset holds exactly the cards still on the counter". At the start it holds all `n` cards. When a customer is served, we remove exactly 1 card, the one we print. When a customer gets -1, we remove nothing. So the rule holds after every customer. With the rule true, `upper_bound(b)` points at the first card above the budget. Every card before it is `≤ b`, and the one just before it is the largest of them. If `upper_bound(b)` is `begin()`, there is no card before it, so every card left costs more than `b`, and -1 is right.

There is 1 more trap, and it is the famous one of this chapter. After `--it`, someone removes the card with `cards.erase(*it)`, or with `cards.erase(v)` where `v` is the value. On a `multiset`, `erase(value)` removes **every** copy of that value. Run Example 2: the 1st customer takes 300, and `erase(300)` wipes all 3 cards. The next customers get -1. The fix is `cards.erase(it)`, which removes only the 1 element the iterator points at.

> **Note:** Print `*it` before `cards.erase(it)`. After `erase(it)` the iterator `it` is invalid, and reading `*it` is undefined behaviour. Also never step back from `begin()`: always compare with `begin()` first.

Each customer now costs 1 `upper_bound`, 1 step back and 1 `erase(it)`, each O(log n) or better. Building the multiset costs O(n log n).

Why not a plain `set<int>` or a Java `TreeSet<Integer>`? They have the same searches, and `TreeSet` even has `floor(b)`. But a set keeps each value once. In Example 2 the 3 cards of 300 become 1 element. The 1st customer takes it, and the 2nd and 3rd customers get -1, while the counter really still had 2 cards. The bag must keep its copies: as separate elements in a C++ `multiset`, or as a count in a Java `TreeMap`.

**C++: `multiset<int>`.** Exactly the code above. `cards.insert(v)` for each card. The multiset keeps the copies, so 3 cards of 300 are 3 elements.

**Java: `TreeMap<Integer, Integer>` as a count map.** Java has no multiset, so we map each value to the number of cards with that value. `cards.merge(v, 1, Integer::sum)` adds a card. For a budget, `Integer v = cards.floorKey(b)` is the largest key `≤ b`, or `null` if there is none. If it is `null`, print -1. Otherwise print `v`, then lower its count; when the count reaches 0, `cards.remove(v)` so the key cannot be found again. Lowering the count instead of calling `remove(v)` is the Java version of `erase(it)` instead of `erase(value)`.

Let's run the count map on Example 2. The map starts as {300: 3}. The 1st customer finds `floorKey(300) = 300`, gets 300, and the map becomes {300: 2}. The 2nd customer leaves {300: 1}. The 3rd customer takes the last card, the count reaches 0, and the key is removed, so the map is empty. The 4th customer gets `null` from `floorKey`, so -1.

> **Note:** Do not write `int v = cards.floorKey(b);`. When no key fits, `floorKey` returns `null`, and unboxing `null` into an `int` throws a `NullPointerException`. Keep it as `Integer`, test for `null`, then use it.

**Python: sorted list plus a "next free slot" pointer.** Python has no sorted multiset, and removing from the middle of a list is O(n). The reference sorts the cards once into `vals`, and gives slot `s` (from 1 to `n`) the card `vals[s - 1]`. `bisect_right(vals, b)` is `i`, the number of cards `≤ b`, so slot `i` is the largest card `≤ b` if it is still free. To skip taken slots fast, `parent[s]` points to a slot to the left that may still be free, and `find(i)` follows these pointers to the rightmost free slot `≤ i`. Slot 0 means "no card left". Taking slot `r` sets `parent[r] = r - 1`. With path halving, each `find` is almost O(1).

**JavaScript and C: the same slot idea.** JavaScript sorts an `Int32Array`, which sorts numbers by value. C uses `qsort`. Both then do the same binary search and the same `find` as the Python reference. Values are at most 10^6, so plain numbers are exact in JavaScript.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Does the search use `upper_bound(b)` and then 1 step back, or `floorKey(b)`?
- Is `begin()` checked before stepping back, and `null` checked in Java?
- Is the card printed before the iterator is erased?
- Does the code remove exactly 1 copy: `erase(it)`, or a lowered count in Java?
- Does a -1 leave the counter untouched?
- Is all output collected and printed once?

[[code-tabs]]

The C++ and Java code have the same shape. First all `n` values go into the sorted bag. Then 1 loop reads each budget, finds the floor, and either prints -1 or prints the value and removes 1 copy. In C++ the answers go into 1 `string` that is written with 1 `cout`. In Java a `StreamTokenizer` reads the numbers fast and a `StringBuilder` collects the output for 1 `print`. The Python version keeps the answers in the list `out` and joins them at the end.

## Testing / Reflection

Let's run the code on sample 1 and watch which card each customer takes.

[[visual:counter-dry-run]]

The sorted cards are 200, 200, 350, 500, 800, 1000. Budget 600: 4 cards are `≤ 600`, the 4th one is 500 and it is free, so 500 leaves. Budget 200: 2 cards are `≤ 200`, the 2nd slot holds 200 and it is free, so that 200 leaves. Budget 199: no card is `≤ 199`, so -1. Budget 1000: all 6 cards fit, and the 6th slot, 1000, is free, so 1000 leaves. Budget 250: 2 cards are `≤ 250`; slot 2 is taken, so the pointer moves left to slot 1, the other 200, and it leaves. The output is 500, 200, -1, 1000, 200.

**Time complexity:** O((n + m) log n). Putting `n` cards in the multiset or the `TreeMap` costs O(n log n). Each of the `m` customers does 1 search and at most 1 removal, O(log n) each. The Python, JavaScript and C versions sort once in O(n log n), then do 1 binary search and 1 almost-constant `find` per customer.

**Space complexity:** O(n) for the cards.

Interesting observations:

- **"Largest value `≤ b`" is a floor search.** In C++ it is the element before `upper_bound(b)`; in Java it is `floorKey(b)`.
- **A bag needs copies.** A `set` or a `TreeSet` silently keeps 1 card per value.
- **Remove by position, not by value.** `erase(it)` takes 1 copy; `erase(value)` takes them all.
- **When removing from an array is slow, skip instead of removing.** The "next free slot" pointers do that in the Python reference.

How we tested it:

- The brute force, which scans every card for every customer, checked every small test.
- Budgets equal to a card, 1 above a card and 1 below a card catch `lower_bound` used as the floor.
- Tests with only 4 different values and many copies catch `erase(value)`.
- Tests with values only from 1 to 15 make many budgets hit a card exactly, so the floor must include `b` itself.
- Tests with many more customers than cards make the counter run out and check -1.
- Tests where most budgets are below most cards check -1 on a full counter.
- Tests with 6 · 10^4 different cards and every budget 10^6 catch the scan over all cards.

Common mistakes:

- Using `lower_bound(b)` as if it were the floor.
- Stepping back from `lower_bound(b)`, which misses a card equal to `b`.
- Stepping back from `begin()`.
- Calling `erase(value)` on a multiset.
- Using a `set` or `TreeSet`, which loses copies.
- Unboxing a `null` from `floorKey` in Java.

Related problems in this chapter: `ticket-multiset-ops` (a count map used as a bag, with a search above `x`) and `best-ticket-for-each` (more matching of requests to sorted items).

Interview follow-ups:

- **What if each customer wants the cheapest card that costs at least `b`?** Use `lower_bound(b)` in C++ and `ceilingKey(b)` in Java, and print -1 when it is `end()` or `null`.
- **What if we must also print the total value of all cards given out?** That sum can reach `6 · 10^4 · 10^6 = 6 · 10^10`, so it needs `long long` in C++ and `long` in Java.
- **What if a customer can return a card later?** Just `insert` it back into the multiset, or raise its count in the `TreeMap`. The slot trick of the Python reference cannot undo a taken slot, so this follow-up needs a real sorted container.
- **What if we want the card closest to `b`, above or below?** Look at the floor and at `lower_bound(b)`, and pick the one with the smaller distance.

**Revision card:** for a bag of values where each request takes the largest value `≤ b`, use a C++ `multiset`: `it = upper_bound(b)`; if `it == begin()` print -1, else `--it`, print `*it`, then `erase(it)`. In Java use a `TreeMap` value → count with `floorKey(b)` and a `null` check, then lower the count. Never `lower_bound(b)` for the floor, never `erase(value)` for 1 copy.

**The largest value at most b sits just before upper_bound(b): step back from there, and remove that 1 card, not its whole value.**
