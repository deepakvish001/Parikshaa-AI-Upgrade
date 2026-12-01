## Problem

**Keep a board of items whose prices keep changing, and after every `cheapest` or `priciest` line print the id of that item, with ties going to the smaller id.**

```
Input:
11
cheapest
set 3 50
set 7 20
cheapest
priciest
set 7 80
cheapest
priciest
set 5 80
priciest
cheapest

Output:
NONE
7
3
3
7
5
3
```

At first the board is empty, so the answer is NONE. Then item 3 costs 50 and item 7 costs 20: the cheapest is 7 and the priciest is 3. Item 7 goes up to 80, so now item 3 is the cheapest and item 7 the priciest. Item 5 joins at 80 as well. Items 5 and 7 share the top price, and the smaller id, 5, wins. Item 3 at 50 is still the cheapest.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **An item has 1 price at a time.** `set i p` gives item `i` the price `p`. If item `i` already had a price, the old price is gone for good. If item `i` was not on the board, it joins.
- **Items never leave.** There is no line that removes an item. Once an item is on the board, it stays.
- **`cheapest` asks for the lowest current price.** It prints the id of that item, not the price.
- **`priciest` asks for the highest current price.** Again it prints an id.
- **Ties go to the smaller id, for both questions.** If items 5 and 7 both cost 80 and 80 is the top price, `priciest` prints 5. If items 2 and 9 both cost 4 and 4 is the lowest price, `cheapest` prints 2.
- **An empty board prints `NONE`.** This can only happen before the first `set`.

The shape of the solution, before we know it:

```
read q -> for each line: change 1 price, or ask for the smallest / largest -> print the answers in order
```

> **Note:** 2 different questions are asked of the same data. `set` needs to find an item **by its id**. `cheapest` and `priciest` need the items **sorted by price**. No single sorted container is sorted both ways at once. That is the whole puzzle of this problem.

### Questions about the input

- How many lines? **From 1 to 5 · 10^4.**
- How big is an id? **From 1 to 10^5.**
- How big is a price? **From 1 to 10^6.** Both fit easily in a 32-bit `int`. We only compare them; we never add or multiply them.
- How many items can be on the board? **Up to the number of `set` lines**, so up to about 5 · 10^4.
- Can the same item get the same price again? **Yes.** `set 4 10` twice in a row is allowed, and nothing changes.

### Questions about the output

- How many lines? **1 for every `cheapest` and `priciest`**, in order. A `set` prints nothing.
- What is on a line? An id from 1 to 10^5, or the word `NONE`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** the 11 lines above → `NONE 7 3 3 7 5 3`.

**Why this example?** It has every kind of line. It starts with a question on an empty board. Item 7 changes its price from the cheapest to the top, so its old price must be forgotten. And items 5 and 7 tie at the top price, so the tie rule decides the answer.

**Example 2:** `set 100000 1000000`, `set 1 1000000`, `cheapest`, `priciest`, `set 1 1`, `priciest`, `cheapest` → `1 1 100000 1`.

**Why this example?** It uses the largest id and the largest price. With 2 items at the same price, both questions print the smaller id 1, because the tie rule is the same for both. Then item 1 drops to price 1, and the 2 answers split.

**Example 3:** `set 4 10`, `set 4 10`, `set 9 10`, `cheapest`, `set 4 11`, `cheapest`, `priciest` → `4 9 4`.

**Why this example?** Item 4 gets the same price 2 times, which must not create 2 copies of item 4. Then 4 and 9 tie at 10, and 4 wins as the smaller id. When item 4 goes up to 11, item 9 becomes the cheapest and item 4 the priciest.

What did we do by hand? We kept a small table "id → price" and crossed out an old price whenever a new one came. For a question, we looked down the price column for the smallest or the largest number. When 2 rows had that number, we took the row with the smaller id.

Observations:

- A `set` line changes exactly 1 row of the table. It never touches the others.
- A question looks at all rows, but only cares about 1 of them: the smallest or largest price, then the smallest id.
- So we want the items kept **in order of (price, id)**: by price first, and by id among equal prices.
- When a price changes, the item must **move** to its new place in that order. Its old place must be emptied.

### Brute force

Let's first write something we are sure is correct. Keep only the table from id to price, and walk the whole table for every question.

```
price = map: id -> price now
set i p:   price[i] = p
cheapest:  walk every (id, p) and keep the smallest (p, id)
priciest:  walk every (id, p) and keep the largest p, with the smallest id among ties
```

This is clearly correct, because every question looks at every item's current price. Old prices are simply overwritten, so they can never be seen.

How fast is it? A test can first set 2.5 · 10^4 different items and then ask 2.5 · 10^4 questions. Each question walks 2.5 · 10^4 items, so the total is about `2.5 · 10^4 · 2.5 · 10^4 ≈ 6 · 10^8` steps. Walking a C++ `map` jumps from tree node to tree node in memory, which is slow. We measured this program on such a test: about 3.5 seconds, and over 8 seconds on another one, against a limit of 1 second.

Still, it is short and obviously right, so we keep it to check the fast solution on small tests.

The chapter gives us a sorted container with O(log n) insert, erase and smallest element. So let's keep every item as a pair `(price, id)` in a C++ `set<pair<int, int>>`. Pairs compare by the 1st value, and on a tie by the 2nd value. So the set is sorted by price, and among equal prices by id, which is exactly the order we wanted. `cheapest` is `board.begin()`. That is O(1).

What does `set i p` do? The first idea is to insert the new pair `(p, i)` and also write `cur[i] = p` in a map. Let's run Example 1. After `set 3 50` and `set 7 20` the set is {(20, 7), (50, 3)}, and `cheapest` correctly prints 7. Then `set 7 80` inserts (80, 7). The set is now {(20, 7), (50, 3), (80, 7)}. The next `cheapest` looks at `begin()` and prints 7. **But this gives the wrong answer!** Item 7 costs 80 now, not 20. The pair (20, 7) is a ghost of an old price, and it is still in the set. The correct answer is 3.

The set does not know that (20, 7) and (80, 7) are "the same item". To the set they are 2 different values. Only we know that item 7 has 1 price at a time, so only we can remove the old pair.

> **Note:** When a container is sorted by a value that can change, a change is always 2 steps: **erase the old entry, then insert the new one.** You cannot edit an element of a `set` in place; its position in the tree depends on its value. To erase the old entry you must know the old value, which is why we keep a second map from id to its current price.

### Optimal

So we keep 2 structures that always agree:

```
cur   = map: id -> its price now
board = sorted set of (price, id), exactly 1 pair per item
set i p:   if i is in cur: erase (cur[i], i) from board
           cur[i] = p; insert (p, i) into board
cheapest:  board is empty -> NONE, else the id of the first pair
priciest:  board is empty -> NONE, else the id of the first pair whose price is the top price
```

Now look at `priciest` more closely. The tempting answer is the last pair of the set, `*board.rbegin()` or `*prev(board.end())`. The last pair has the largest price, yes. But among pairs with that price, the set keeps the larger id **later**. So the last pair is the top price with the **largest** id. In Example 1, after `set 5 80` the set ends with (80, 5), (80, 7), and the last pair says 7. The rule wants 5.

The fix uses a bound, the tool of this chapter. Let `top = board.rbegin()->first`, the top price. Then `board.lower_bound({top, 0})` is the first pair that is at least (top, 0). No id is 0 or less, so that is the first pair with price `top`, and it has the smallest id among them. It costs 1 more O(log n) search. Another fix is a 2nd set of `(-price, id)` pairs, whose `begin()` is the top price with the smallest id; that doubles the work on every `set`, so the bound is simpler.

> **Note:** A sorted set of pairs breaks ties the same way at both ends. `begin()` gives the smallest 2nd value among the smallest 1st values. `rbegin()` gives the **largest** 2nd value among the largest 1st values. When the tie rule says "smaller id" at the top end, use `lower_bound({top, smallest possible id})`, not `rbegin()`.

Why is this correct? We keep 1 rule true after every line: "`board` holds exactly 1 pair `(cur[i], i)` for every item `i` on the board, and nothing else". At the start both are empty, so the rule holds. A `set` of a new item adds its pair. A `set` of an old item first erases the pair with the old price, which is in the board by the rule, and then adds the pair with the new price. So after every `set` the rule still holds. Then the first pair of `board` is the smallest (price, id) among the real current prices, which is exactly `cheapest`. And the first pair with the top price is `priciest`.

Every line now costs O(log n): 1 map lookup, at most 1 erase, 1 insert, or 1 or 2 searches. With `n` at most 5 · 10^4, that is about 16 steps per search.

Now let's look at each language, because this chapter is about using the library well.

**C++: `map<int, int>` and `set<pair<int, int>>`.** We use `cur.find(i)` to see whether item `i` already has a price. If it does, `board.erase({it->second, i})` removes the old pair. `erase` by value is fine here, because a `set` holds each pair at most once. Then `cur[i] = p` and `board.insert({p, i})`. For `cheapest` we print `board.begin()->second`. For `priciest` we read the top price from `board.rbegin()` and print `board.lower_bound({top, 0})->second`.

**Java: `HashMap<Integer, Integer>` and `TreeSet<Long>`.** Java has no pair type, so the reference packs a pair into 1 `long`: the key is `price · 2^17 + id`. Ids are below 2^17 = 131072, so the id fits in the low 17 bits and never spills into the price. Larger prices give larger keys, and equal prices are ordered by id. So the `TreeSet` sorts exactly like the C++ set of pairs. `cur.put(i, p)` returns the old price, or `null` if the item is new; if it is not `null`, we remove the old key. `board.first() & MASK` gives the cheapest id, where `MASK = 2^17 - 1`. For `priciest`, `top = board.last() >> 17` is the top price, and `board.ceiling(top << 17)` is the smallest key with that price, so its low bits are the smallest id. `ceiling` returns `null` when nothing is that large, but here a key with price `top` always exists.

A `TreeSet<int[]>` with a comparator also works: `new TreeSet<>((a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]))`. A `TreeSet` decides "equal" with the comparator, not with `equals`, so `remove(new int[]{old, i})` finds the old pair even though it is a different array object. The `long` key is just shorter and faster, and it avoids 1 small array per item.

> **Note:** In Java, `board.last()` on a `TreeSet<Long>` of packed keys gives the top price with the **largest** id, the same trap as `rbegin()` in C++. Use `ceiling(top << 17)` to get the smallest id at the top price. And write `(long) p << 17`, not `p << 17`: the shift on an `int` would overflow, because 10^6 · 2^17 is about 1.3 · 10^11.

**Python: a dict and 2 heaps.** Python has no built-in sorted set. The reference keeps `price`, a dict from id to its price now, and 2 heaps from the `heapq` module. `lo` holds `(price, id)`, so its top is the smallest price with the smallest id. `hi` holds `(-price, id)`, so its top is the largest price with the smallest id. A heap cannot erase an element from the middle. So a `set` only pushes the new pair, and old pairs stay behind. When a question looks at the top of a heap, it checks whether that pair still matches `price[id]`. If not, the pair is a ghost, and it is popped. This is called **lazy deletion**. Each pushed pair is popped at most once, so the total work is O(q log q).

**JavaScript and C: the same 2 heaps.** Neither has a sorted set, so both write a small binary heap by hand and use lazy deletion like the Python version. In C, an array `price[id]` of size 10^5 + 1 replaces the map, and 0 means "not on the board".

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Does `set` of an item that is already on the board erase its old pair before inserting the new one?
- Does `set` of a new item just insert, without trying to erase anything?
- Does `set` with the same price as before leave exactly 1 pair for that item?
- Does `cheapest` take the first pair, and `priciest` the **first** pair with the top price?
- Does an empty board print `NONE` for both questions?
- In Java, is the packed key built with a `long` shift?
- Is every answer added to 1 output string that is printed once?

[[code-tabs]]

The C++ and Java loops read the operation word first. A `set` reads 2 more numbers, erases and inserts. A question checks for an empty board, then makes 1 or 2 searches. C++ collects the answers in 1 `string`, and Java reads lines with a `BufferedReader` and collects them in a `StringBuilder`. Python keeps the dict and the 2 heaps, and joins the list `out` at the end.

## Testing / Reflection

Let's run the Python reference on Example 1 and watch the dict and both heaps after every line.

[[visual:price-dry-run]]

Line 1 finds an empty board and prints NONE. Lines 2 and 3 put item 3 at 50 and item 7 at 20 into the dict and into both heaps. Line 4 looks at the top of `lo`, which is (20, 7); it matches the dict, so it prints 7. Line 5 looks at the top of `hi`, which is (-50, 3), and prints 3. Line 6 sets item 7 to 80. The dict changes, and both heaps get the new pair; the old pair (20, 7) is still inside `lo`. Line 7 looks at `lo` again. Its top is (20, 7), but `price[7]` is 80 now, so the ghost is popped. The new top is (50, 3), which matches, and 3 is printed. Line 8 finds (-80, 7) on top of `hi` and prints 7. Line 9 adds item 5 at 80. Line 10 looks at `hi`: its top is now (-80, 5), because 5 is smaller than 7 among the pairs with -80. It prints 5. Line 11 prints 3 again. The output is NONE, 7, 3, 3, 7, 5, 3.

**Time complexity:** O(q log q). In C++ and Java each line does at most 1 lookup, 1 erase, 1 insert and 2 searches, each O(log q). In Python, each `set` pushes 2 pairs, and each pair is popped at most once over the whole run, so the total heap work is also O(q log q).

**Space complexity:** O(q). The C++ and Java sets hold 1 pair per item. The Python heaps can hold up to 2 pairs per `set` line, ghosts included.

Interesting observations:

- **One sorted container cannot be sorted by 2 things.** We find items by id in a map and order them by price in a set, and we keep the 2 in step.
- **A change of key is erase plus insert.** The set cannot see that 2 pairs belong to 1 item. Only our map can tell it which old pair to remove.
- **Pairs break ties the same way at both ends.** At the bottom that gave the smaller id for free. At the top it gave the larger id, and a `lower_bound` fixed it.

How we tested it:

- The brute force, which walks a plain dict for each question, checked every small test.
- Tests where 30 items change their price again and again catch a solution that never erases the old pair: soon a ghost price sits at one end.
- Tests with only 4 different prices put many ids at the top and the bottom price, which catches `rbegin()` and `last()` at the top.
- Tests that first set 2.5 · 10^4 different items and then ask 2.5 · 10^4 questions catch the full walk per question.
- Tests with ids near 10^5 and prices near 10^6 check the largest values and, in Java, the `long` packing.

Common mistakes:

- Inserting the new pair without erasing the old one.
- Taking the last pair for `priciest` and printing the largest id among a tie.
- Erasing `(p, i)` with the **new** price instead of the old one, which erases nothing.
- Shifting an `int` in Java and getting a negative or wrong key.
- Walking every item for each question.
- Forgetting the `NONE` case before the first `set`.

Related problems in this chapter: `top-and-bottom-board` (the smallest and largest of a bag, without updates) and `count-in-range-map` (walking a sorted map between 2 bounds).

Interview follow-ups:

- **What if there is also `remove i`?** Look up `cur[i]`, erase the pair `(cur[i], i)` from the set and the key from the map. With the Python heaps, delete the dict key; any pair of that id becomes a ghost on its own, because the id no longer has a price.
- **What if `priciest` must break ties by the larger id?** Then `rbegin()` is exactly right, and the `lower_bound` step is not needed.
- **What if we must print the 3rd cheapest item?** Walking 3 steps from `begin()` is fine for a small fixed number. For any `k` we need an order statistics tree; see `rank-on-insert`.
- **What if a question asks for the cheapest item with price at least `x`?** That is `board.lower_bound({x, 0})` in C++ and `board.ceiling((long) x << 17)` in Java, the same set with a different search.

**Revision card:** items with a price that changes, and questions for the lowest or highest price: keep `id → price` in a map and `(price, id)` pairs in a sorted set; on a change erase the old pair, then insert the new one. The cheapest is `begin()`. For the priciest with the smaller id on a tie, use `lower_bound({top, 0})` (Java: `ceiling`), not `rbegin()` (Java: `last()`).

**When a sorted value changes, take the old one out before you put the new one in.**
