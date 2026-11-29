## Problem

**Keep a desk of ticket prices where a price can appear many times, and answer `add x`, `sell x`, `count x` and `smallest-above x` in order.**

```
Input:
10
add 500
add 300
add 500
count 500
smallest-above 300
sell 500
count 500
sell 400
smallest-above 500
smallest-above 299

Output:
2
500
YES
1
NO
NONE
300
```

After the 3 adds the desk holds 300, 500 and 500. There are 2 tickets at 500, and the cheapest ticket above 300 costs 500. Selling 1 ticket at 500 leaves 1 ticket at 500. Nobody has a ticket at 400, so that sale prints NO. No ticket costs more than 500, so that line prints NONE. The cheapest ticket above 299 is the one at 300.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **The desk is a bag, not a set.** 2 fans can drop off 2 tickets with the same price. Both tickets are on the desk, and both can be sold. So the desk must remember how many tickets each price has.
- **`add x` prints nothing.** It only puts 1 more ticket at price `x` on the desk.
- **`sell x` wants the exact price `x`.** If the desk has at least 1 ticket at `x`, exactly 1 of them goes away and we print `YES`. If not, we print `NO` and nothing changes. A ticket at 450 is no use to a buyer who asked for 400.
- **`count x` prints how many tickets cost exactly `x`.** This can be 0.
- **`smallest-above x` is strictly above.** A ticket that costs exactly `x` does not count. If no ticket costs more than `x`, we print `NONE`.
- **Every line works on the desk as it is right now.** A price that sold out earlier must not show up in a later answer.

The shape of the solution, before we know it:

```
read q -> for each line: change the desk, or ask the desk -> print the answers in order
```

> **Note:** 3 of the 4 questions are about 1 exact price: is it there, how many copies, remove 1 copy. Only `smallest-above` needs the prices in **sorted order**. That 1 operation is the reason this problem belongs to the chapter on ordered containers and not to the chapter on hash maps.

### Questions about the input

- How many lines? **From 1 to 6 · 10^4.**
- How big is a price? **From 1 to 10^6.** That fits easily in a 32-bit `int`. We only compare prices; we never add or multiply them. So nothing overflows.
- How many tickets can share 1 price? **Up to `q`.** A test can add the same price thousands of times. Keep that in mind, because it decides which tools are fast enough.

### Questions about the output

- How many lines? **1 for every `sell`, `count` and `smallest-above`**, in the same order. An `add` prints nothing.
- What can a line be? `YES` or `NO` for a sale, a number from 0 to `q` for a count, and a price or the word `NONE` for `smallest-above`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** the 10 lines above → `2 500 YES 1 NO NONE 300`.

**Why this example?** It uses all 4 operations. It has a price with 2 copies, a sale of a price nobody has, a `smallest-above` that finds nothing, and a `smallest-above` whose `x` is 1 below a real price. A solution that mixes up "above" and "at least" fails on the line `smallest-above 300`, because it prints 300 instead of 500.

**Example 2:** `add 200` three times, then `sell 200`, `sell 200`, `count 200`, `smallest-above 199` → `YES YES 1 200`.

**Why this example?** Here 1 price has 3 copies, and we sell 2 of them. The desk must still hold the 3rd ticket. Any solution that forgets copies, or removes all copies at once, prints `NO` for the 2nd sale and 0 for the count.

**Example 3:** `count 7`, `sell 7`, `add 1000000`, `smallest-above 999999`, `smallest-above 1000000` → `0 NO 1000000 NONE`.

**Why this example?** It starts with an empty desk, so the answers are 0 and NO. Then it uses the largest price, 10^6. Above 999999 we find 1000000, and above 1000000 there is nothing.

What did we do by hand? For `count 500` we looked at the desk and counted the tickets at 500. For `smallest-above 300` we looked at the prices from small to large and stopped at the first one bigger than 300. For `sell 500` we took away 1 ticket at 500, and we did **not** touch the other one.

Observations:

- The questions need 2 kinds of knowledge: the number of copies of 1 price, and the order of the different prices.
- The order is only needed between **different** prices. If 500 appears 2 times, `smallest-above` still gives the answer 500 once.
- So a good picture of the desk is a sorted list of different prices, and next to each price the number of tickets at that price.
- A price with 0 tickets must leave that list. Otherwise `smallest-above` could print a price that has sold out.

### Brute force

Let's first write something we are sure is correct. Keep every ticket in a plain list, in any order.

```
desk = empty list
for each line:
    add x:            append x to desk
    sell x:           if x is in desk: remove 1 copy, print YES; else print NO
    count x:          walk the whole desk and count the x's
    smallest-above x: walk the whole desk, keep the smallest value > x, or NONE
```

This is clearly correct, because every answer looks at every ticket. But how fast is it? The desk can hold up to 6 · 10^4 tickets, and each line can walk the whole desk. With 3 · 10^4 adds and then 3 · 10^4 questions, that is about `3 · 10^4 · 3 · 10^4 = 9 · 10^8` steps. In Python that takes minutes. Even in C++ it is too close to the limit to trust.

It is still useful. On small tests it is so simple that we believe it, and we use it to check the fast solution.

The chapter gives us a sorted container with O(log n) insert, find and erase. The first idea is a set: C++ `set<int>` or Java `TreeSet<Integer>`. `add x` becomes `insert(x)`, `sell x` becomes `erase(x)`, and `smallest-above x` becomes `upper_bound(x)` in C++ or `higher(x)` in Java. Let's try it on Example 2. We add 200 three times. The set ignores the 2nd and 3rd insert, because it already has 200. So the set is {200}. The 1st `sell 200` removes it and prints YES. The 2nd `sell 200` finds nothing and prints NO. **But this gives the wrong answer!** The desk had 3 tickets at 200, so the 2nd sale must succeed, and the count must be 1 at the end, not 0. A set keeps each value once. It cannot hold a bag.

C++ has a sorted bag: `multiset<int>`. It keeps every copy, in sorted order. Now there is a second trap, and it is a famous one. Someone writes `sell x` as `desk.erase(x)`. On a multiset, `erase(value)` removes **every** copy of that value and returns how many it removed. Run Example 2 again: the desk is {200, 200, 200}, and the 1st sale wipes out all 3 tickets. The 2nd sale prints NO. Wrong again, for a different reason.

> **Note:** On a C++ `multiset`, `erase(x)` removes all copies of `x`. To remove exactly 1 copy, find it first and erase that 1 position: `auto it = s.find(x); if (it != s.end()) s.erase(it);`. Never call `s.erase(s.find(x))` without the check: erasing `end()` is undefined behaviour and can crash.

### Optimal

With the `find` fix, the multiset handles 3 of the 4 lines well. `insert` is O(log n). `find` plus `erase(it)` is O(log n). `upper_bound(x)` returns the first element bigger than `x` in O(log n), or `end()` if there is none. What about `count x`? The multiset has a member called `count(x)`, so it looks done.

It is not. The C++ standard says that `multiset::count(x)` takes time O(log n + c), where `c` is the number of copies of `x`. It finds the first copy and then walks over the copies one by one. If a test adds the same price 3 · 10^4 times and then asks `count` 3 · 10^4 times, each count walks 3 · 10^4 tree nodes. That is again about 9 · 10^8 steps, now hidden inside a library call. Our timing of that program on such a test was close to 4 seconds against a limit of 1 second.

> **Note:** "The library has a function for it" does not mean "the function is fast". `multiset::count`, `distance(lo, hi)` between 2 multiset iterators, and `std::count` over a container all walk element by element. Read the complexity in the documentation, not just the name.

The fix is to store the count instead of counting. Keep a **sorted map** from price to the number of tickets at that price:

```
desk = sorted map: price -> tickets at that price (always >= 1)
add x:            desk[x] += 1
sell x:           if x not in desk: print NO
                  else: desk[x] -= 1; if it became 0, erase key x; print YES
count x:          print desk[x] if x is in desk, else 0
smallest-above x: the first key > x, or NONE
```

Why is this correct? We keep 1 rule true after every line: "the keys of the map are exactly the prices that have at least 1 ticket on the desk, and each value is the number of those tickets". At the start the desk and the map are both empty, so the rule holds. `add` raises 1 value, or creates the key with value 1. `sell` lowers 1 value and erases the key when the value reaches 0. So after every line the rule still holds. Then `count x` is just the value of key `x`, and `smallest-above x` is the smallest key above `x`. The key is a real price with at least 1 ticket, because a key with 0 tickets never stays in the map.

Every line is now 1 search in a balanced tree: O(log d), where `d` is the number of different prices, at most 6 · 10^4. That is about 16 steps per line.

Now let's look closely at each language, because this chapter is about using the library well.

**C++: `map<int, int>`.** `desk[x]++` adds a ticket. Here `operator[]` is the right tool, because a missing key is created with value 0 and then becomes 1. For `sell` and `count` we use `find`, because `desk[x]` would create a key with value 0 just by looking:

```cpp
auto it = desk.find(x);
if (it != desk.end() && --it->second == 0) desk.erase(it);
```

For `smallest-above x` we use `desk.upper_bound(x)`. Remember the 2 bounds. `lower_bound(x)` is the first key **at least** `x`. `upper_bound(x)` is the first key **greater than** `x`. We want strictly greater, so `upper_bound`. If it returns `desk.end()`, we print NONE.

**Java: `TreeMap<Integer, Integer>`.** Java has no multiset, so the count map is the standard way to keep a sorted bag. `desk.merge(x, 1, Integer::sum)` adds a ticket. For a sale we call `desk.get(x)`, which returns `null` if the price is missing; then we either `remove(x)` or `put(x, c - 1)`. `desk.getOrDefault(x, 0)` answers `count`. For `smallest-above` we call `desk.higherKey(x)`. Java names the 4 neighbours clearly: `floorKey` is at most `x`, `ceilingKey` is at least `x`, `lowerKey` is strictly less, and `higherKey` is strictly greater. Each returns `null` when there is no such key.

> **Note:** In Java, `Integer up = desk.higherKey(x); out.append(up)` prints the word `null` when there is no answer, and `int up = desk.higherKey(x)` throws a `NullPointerException`. Always check for `null` first, then print NONE.

**Python: `dict` plus a sorted list.** Python has no built-in sorted map. The reference keeps `cnt`, a dict from price to tickets, and `keys`, a sorted list of the prices with at least 1 ticket. A price enters `keys` with `insort` when its 1st ticket arrives, and leaves with `pop` when its last ticket is sold. `bisect_right(keys, x)` is the position of the first key bigger than `x`, which is exactly `upper_bound`. Inserting into the middle of a Python list moves the later items, but that move is a fast memory copy, and with at most 6 · 10^4 prices it stays well inside the limit.

**JavaScript: `Map` plus a sorted array.** The same plan: a `Map` for counts, and a sorted array of keys with a hand-written binary search for the first key above `x`. Prices are at most 10^6, so plain numbers are exact.

**C: sort first, then a Fenwick tree.** C has no sorted map at all. The C reference reads every line first, sorts all the prices that appear, and gives each price its position in that sorted list. A count array answers `count`. A Fenwick tree over the positions counts the tickets at or below `x`; if that is `t` and the desk has `total` tickets, the answer to `smallest-above` is the price of the ticket number `t + 1` in sorted order, or NONE when `t = total`.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Does `add` create a missing key with count 1, and raise an existing one by 1?
- Does `sell` remove exactly 1 ticket, and erase the key only when the count reaches 0?
- Does `sell` of a missing price print NO and change nothing?
- Is `count` of a missing price 0, and does it **not** create a key?
- Does `smallest-above` use "greater than" (`upper_bound`, `higherKey`) and not "at least"?
- Is every answer added to 1 output string that is printed once?

[[code-tabs]]

The C++ and Java code have the same loop: read the operation and the price, then do 1 of 4 small things. In C++ the operation is read into a `string` and compared with `"add"`, `"sell"` and `"count"`; anything else is `smallest-above`. The answers go into 1 `string` that is written with 1 `cout`. In Java a `BufferedReader` reads 1 line at a time and a `StringTokenizer` splits it into the 2 words. A `StringBuilder` collects the output for 1 `print`. The Python version does the same with a dict and the `bisect` module, and every answer goes into the list `out`, which is joined at the end.

## Testing / Reflection

Let's run the code on Example 1 and watch the map and the sorted prices after every line.

[[visual:desk-dry-run]]

Line 1 adds 500, so the map is {500: 1}. Line 2 adds 300, and the sorted prices become 300, 500. Line 3 adds another 500; the map is {300: 1, 500: 2}, and the key list does not change, because 500 is already a key. Line 4 prints 2. Line 5 looks for the first key above 300 and finds 500. Line 6 sells 1 ticket at 500; its count drops to 1, so the key stays. Line 7 prints 1. Line 8 asks for 400, which is not a key, so it prints NO. Line 9 looks above 500 and finds nothing: NONE. Line 10 looks above 299 and finds 300. The output is 2, 500, YES, 1, NO, NONE, 300.

**Time complexity:** O(q log q). Each of the `q` lines does a constant number of searches, inserts or erases in a balanced tree with at most `q` keys, and each costs O(log q). Reading and printing are O(q).

**Space complexity:** O(q) for the map in the worst case, when every price is different.

Interesting observations:

- **A set answers "is it here?", a bag needs "how many are here?".** A sorted map from value to count is a sorted bag that also answers "how many?" in O(log n).
- **The order is only needed between different values.** That is why 1 key per price is enough for `smallest-above`.
- **Erase a key at count 0.** Then every key is a real price on the desk, and the neighbour searches can trust the keys.

How we tested it:

- The brute force, which keeps every ticket in a plain list, checked every small test.
- Tests with only 5 different prices and many copies catch `erase(x)` on a multiset and the `TreeSet` that drops copies.
- Tests that pile 3 · 10^4 tickets on 1 price and then ask `count` again and again catch the slow `multiset::count`.
- Tests with many sales check that sold-out prices leave the key list, so `smallest-above` never prints them.
- Tests near the largest price check that `smallest-above` prints NONE at the top.

Common mistakes:

- Using a set, so copies of a price are lost.
- Calling `erase(x)` on a multiset and removing every copy.
- Calling `erase(find(x))` when `x` is missing.
- Trusting `multiset::count` when 1 price has thousands of copies.
- Using `lower_bound` or `ceilingKey` and printing a ticket at exactly `x`.
- Reading `desk[x]` in C++ for a count, which quietly adds a key with count 0 that `upper_bound` can then return.
- Printing Java's `null` instead of NONE.

Related problems in this chapter: `top-and-bottom-board` (a bag of bids where you need the smallest and the largest) and `price-update-board` (a sorted map whose values change).

Interview follow-ups:

- **What if we also need `largest-below x`?** In C++ take `it = desk.lower_bound(x)`, the first key at least `x`. If `it` is not `begin()`, the answer is the key just before it, `prev(it)->first`; otherwise there is none. In Java call `desk.lowerKey(x)`.
- **What if `sell x` may give any ticket that costs at least `x`?** Use `lower_bound(x)` (`ceilingKey(x)` in Java) to find the cheapest such price, and lower its count. This is the same map with a different search.
- **What if we must print how many tickets cost more than `x`?** A plain map cannot answer that fast, because it would have to add up all counts above `x`. The C reference's Fenwick tree answers it in O(log n): the total minus the tickets at or below `x`.
- **What if there were only `add`, `sell` and `count`, with no `smallest-above`?** Then no order is needed, and a hash map from price to count is enough, with O(1) average time per line.

**Revision card:** a sorted bag of values with exact-value questions and "next value above x": keep a sorted map value → count (C++ `map<int, int>`, Java `TreeMap`), erase a key at count 0, and use `upper_bound(x)` / `higherKey(x)` for strictly above. Avoid a set (loses copies), `erase(x)` on a multiset (removes all copies) and `multiset::count` (walks every copy).

**When a value can repeat, store how many times it appears, and keep only the values that are really there.**
