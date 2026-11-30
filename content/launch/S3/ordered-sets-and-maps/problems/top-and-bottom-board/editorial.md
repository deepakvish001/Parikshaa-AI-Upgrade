## Problem

**A board holds bids, and the same bid can be on it many times. Process `q` lines: `add x` puts 1 bid of `x` on the board, `remove x` takes 1 copy of `x` off (it is always there), and `extremes` prints the smallest and the largest bid, or `EMPTY`.**

```
Input:
8
add 1500
add 1200
add 1500
extremes
remove 1500
extremes
remove 1200
extremes

Output:
1200 1500
1200 1500
1500 1500
```

2 traders bid 1500. When 1 of them withdraws, the other 1500 is still on the board, so the largest bid stays 1500.

## Understand The Problem

Let's read slowly and ask questions before we write anything.

> **Note:** The board is a **multiset**: it keeps every copy. `remove x` takes away exactly 1 copy, not every bid of `x`.

Break the statement into parts:

- **`add x`**: 1 more copy of `x`.
- **`remove x`**: 1 copy fewer. The statement promises a copy is there.
- **`extremes`**: the smallest and the largest bid on the board, as `min max`. With 1 bid, both are the same number. An empty board prints `EMPTY`.

The shape of the solution:

```
bids -> a sorted container that keeps copies -> first and last element
```

### Questions about the input

- How many lines? **1 to 4 · 10^4.**
- How big is a bid? **1 to 10^9.** It fits in an `int`; we only compare bids.
- Can `remove` name a bid that is not there? **No.** We do not need to handle that.

### Questions about the output

- One line per `extremes`, in order. There is at least 1.

## Coming Up With The Solution

Let's work some boards by hand.

**Example 1:** the sample above → `1200 1500`, `1200 1500`, `1500 1500`.

**Why this example?** 1500 is on the board 2 times and 1 copy is removed. Any program that forgets copies prints `1200 1200` on the 2nd line.

**Example 2:** `extremes`, `add 7`, `extremes` → `EMPTY`, `7 7`.

**Why this example?** An empty board, then a board with 1 bid, where the smallest and the largest are the same bid.

**Example 3:** `add 5`, `add 5`, `remove 5`, `remove 5`, `extremes` → `EMPTY`.

**Why this example?** 2 copies go on and 2 copies come off. The board must really be empty at the end.

Observations:

- We need the 2 ends of a sorted collection that changes all the time. A sorted container gives both ends in O(1) or O(log n).
- The container must count copies. A plain `set` / `TreeSet` keeps each value once, so it cannot.

### Brute force

Keep every bid in a list. `add` appends, `remove` deletes 1 matching item, and `extremes` scans the list for its min and max.

```
add x:    list.append(x)
remove x: list.remove(x)        // removes 1 copy
extremes: print min(list), max(list), or EMPTY
```

This is correct. But each `extremes` costs O(n). With 2 · 10^4 bids on the board and then 2 · 10^4 `extremes` lines, that is about 8 · 10^8 element visits, several seconds in Python.

### Optimal

Use a sorted container that keeps copies.

```
board = empty sorted multiset
add x:    insert x
remove x: remove 1 copy of x
extremes: print the first and the last element, or EMPTY
```

Each change is O(log n), and both ends are O(1) in C++ and O(log n) in Java. The whole program is O(q log q).

- **C++:** `multiset<int> board;`. `board.insert(x)` adds a copy. `*board.begin()` is the smallest and `*board.rbegin()` the largest. To remove 1 copy, write `board.erase(board.find(x));`: `find` gives an iterator to 1 copy, and erasing an iterator removes exactly that element.
- **Java:** there is no multiset, so use `TreeMap<Integer, Integer> board` from a bid to its number of copies. `board.merge(x, 1, Integer::sum)` adds a copy. To remove, read the count: if it is 1, `remove(x)` the key, else `put(x, c - 1)`. `firstKey()` and `lastKey()` are the ends, because a key stays only while it has a copy.

Now the tempting wrong turn, in C++. `multiset` has `erase(x)`, so a student writes `board.erase(1500)`. **But this gives the wrong answer!** `erase` with a value removes **every** copy of that value and returns how many it removed. In example 1 the board 1200, 1500, 1500 becomes just 1200, and the 2nd line prints `1200 1200`.

> **Note:** On a `multiset`, `erase(value)` removes all copies, and `erase(iterator)` removes 1. To remove 1 copy, write `erase(find(x))`. Only do that when `x` is surely there, because `find` returns `end()` for a missing value, and erasing `end()` is undefined behaviour.

The Java version of the same mistake is to reach for `TreeSet<Integer>`. A set keeps each value once, so the 2nd `add 1500` changes nothing. Then `remove 1500` takes away the only 1500, and the 2nd line again prints `1200 1200`.

> **Note:** A Java "count map" is the standard multiset: `TreeMap<value, count>`. Delete the key when its count reaches 0. Otherwise `firstKey` and `lastKey` would return a bid that is no longer on the board.

Let's check the count map on example 1. After the 3 adds it is {1200: 1, 1500: 2}, so the ends are 1200 and 1500. `remove 1500` makes it {1200: 1, 1500: 1}; the ends do not change. `remove 1200` drops the key 1200, so the map is {1500: 1} and both ends are 1500.

## Writing The Solution

Sanity checks first:

- Does `remove` take away exactly 1 copy?
- Does a board with 1 bid print that bid 2 times?
- Does an empty board print `EMPTY`?

[[code-tabs]]

C++ uses `multiset<int>` with `erase(find(x))`. Java uses a `TreeMap` count map. Python has no sorted container, so it keeps a count dictionary and 2 heaps: a min-heap for the smallest bid and a max-heap (values stored negated) for the largest. A heap top whose count has dropped to 0 is popped only when an `extremes` line looks at it. C and JavaScript read all lines first, sort the different bids once, and keep the counts in a Fenwick tree.

## Testing / Reflection

Let's run the code on the first sample. Watch the count of each bid as the copies come and go.

[[visual:board-dry-run]]

**Time complexity:** O(q log q): every insert and every removal is O(log q), and the ends are cheap. The brute force was O(q · n).

**Space complexity:** O(q) for the bids on the board.

Interesting observations:

- **The 2 ends of a sorted container are free.** `begin()` and `rbegin()`, or `firstKey()` and `lastKey()`, need no search.
- **Remove by iterator, not by value, when copies matter.** It is the one line that separates a multiset from a set.
- **A count map is a multiset in disguise.** It also uses less memory when the same bid comes many times.

Common mistakes:

- `multiset::erase(x)`, which removes every copy.
- A `TreeSet` or `set`, which never stores a 2nd copy.
- Leaving a key with count 0 in the Java map, so a removed bid still shows as an end.

Related problems in this chapter: `ticket-multiset-ops` (more multiset calls: count, erase 1 copy, erase all copies) and `window-max-multiset` (the same 2 ends over a sliding window).

Interview follow-ups:

- **What if `remove x` may name a bid that is not there?** In C++ check `auto it = board.find(x); if (it != board.end()) board.erase(it);`. In Java use `board.get(x)` and skip when it is `null`.
- **What if we also need the 2nd largest bid?** In C++ step 1 back from `rbegin()`. In Java look at the count of `lastKey()`: if it is 2 or more, it is the answer too; otherwise use `lowerKey(lastKey())`.

**Revision card:** smallest and largest of a changing board with repeats: C++ `multiset` with `erase(find(x))`, Java `TreeMap<Integer, Integer>` count map with `firstKey` / `lastKey`. O(q log q). `erase(x)` removes all copies (WA), `TreeSet` loses copies (WA), scanning for min and max each time is too slow (TLE).

**On a multiset, erase(find(x)) removes 1 copy; erase(x) removes them all.**
