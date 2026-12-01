## Problem

**Coach Harpreet's notebook gets `q` lines: `add name` when a player arrives, `drop name` when a player leaves, and `show` when she reads the roster out. For every `show`, print the names present right now in dictionary order, or `EMPTY`.**

```
Input:
9
add riya
add aman
add kabir
show
drop aman
add riya
drop zoya
add bela
show

Output:
aman kabir riya
bela kabir riya
```

Riya says hello 2 times but is 1 player. Zoya never came, so her `drop` changes nothing.

## Understand The Problem

Let's read slowly and ask questions before we write anything.

> **Note:** The roster is a **set** of names: a name is either on it or not. Adding a name that is already there, or dropping a name that is not there, leaves the roster as it was.

Break the statement into parts:

- **`add name`**: put the name on the roster if it is not there yet.
- **`drop name`**: take the name off if it is there.
- **`show`**: print every name on the roster, smallest first, separated by single spaces. An empty roster prints `EMPTY`.

The shape of the solution:

```
operations -> a set that stays sorted -> walk it from smallest to largest on show
```

### Questions about the input

- How many operations? **1 to 5 · 10^4.**
- What is a name? **1 to 10 lowercase letters.** Dictionary order compares letter by letter, and a name comes before every longer name it starts: `ab` < `abc` < `b`.
- How much can the shows print? **At most 5 · 10^4 names in total**, so printing is never the slow part.

### Questions about the output

- One line per `show`, in order. There is at least 1 `show`.

## Coming Up With The Solution

Let's work some notebooks by hand.

**Example 1:** the sample above → `aman kabir riya`, then `bela kabir riya`.

**Why this example?** The names arrive as riya, aman, kabir, which is not sorted. It also has a repeated `add` and a `drop` of someone who is not there.

**Example 2:** `show`, `add om`, `drop om`, `show` → `EMPTY`, `EMPTY`.

**Why this example?** The roster is empty at the start and empty again at the end. Both shows must print the word `EMPTY`, not a blank line.

**Example 3:** `add abc`, `add ab`, `add b`, `add abcd`, `show` → `ab abc abcd b`.

**Why this example?** It tests dictionary order with prefixes. `b` is the shortest name but comes last, because `a` < `b` at the first letter.

Observations:

- We need 2 things at once: "each name once" and "always sorted". A hash set gives the first but not the second.
- Sorting the names again before every `show` would work, but an ordered set keeps them sorted all the time for O(log n) per change.

### Brute force

Keep the names in a plain list. On `add`, walk the list and append only if the name is missing. On `drop`, walk the list and remove it if found. On `show`, sort a copy and print it.

```
for each operation:
    add x:  if x not in list: list.append(x)
    drop x: if x in list: list.remove(x)
    show:   print sorted(list) or EMPTY
```

This is correct. Each `add` or `drop` costs O(n) for the walk, so the whole notebook is O(q · n) plus the sorts. With 5 · 10^4 operations that is about 10^9 steps in the worst case.

### Optimal

Use an ordered set. It is a balanced binary search tree: insert, erase and find are O(log n), and a loop over it visits the keys from smallest to largest.

```
roster = empty ordered set
for each operation:
    add x:  roster.insert(x)     // does nothing if x is there
    drop x: roster.erase(x)      // does nothing if x is missing
    show:   print the roster in order, or EMPTY
```

- **C++:** `set<string> roster;`. `roster.insert(name)` adds a new name and ignores a repeat. `roster.erase(name)` returns how many it removed, 0 or 1, and never crashes on a missing name. A range `for` loop over the set goes in sorted order, because `string` compares in dictionary order.
- **Java:** `TreeSet<String> roster = new TreeSet<>();`. `add` returns `false` for a repeat, `remove` returns `false` for a missing name. A for-each loop, or `String.join(" ", roster)`, walks it in `compareTo` order.

Now the tempting wrong turn. A student knows that a set removes repeats, and in Java the first set that comes to mind is `HashSet`, or `LinkedHashSet` because it gives a "stable" order. **But this gives the wrong answer!** `LinkedHashSet` keeps the order of insertion, so example 1 prints `riya aman kabir`. A C++ `unordered_set` is no better: its loop order comes from the hash buckets, which have nothing to do with the alphabet. With GCC, example 1 printed `kabir aman riya`.

> **Note:** "No repeats" and "sorted" are different promises. Hash sets give only the first. `set` / `TreeSet` give both, at O(log n) per operation instead of O(1) on average.

The second wrong turn is about a missing name. In Python, `roster.remove(name)` raises `KeyError` when the name is not there, so the program stops at `drop zoya` with a runtime error. Use `discard`, which does nothing for a missing name. C++ `erase(key)` and Java `remove` are already safe.

> **Note:** Before you call a remove method, know what it does with a key that is not there. C++ `set::erase(key)` returns 0, Java `remove` returns `false`, Python `discard` is silent, and Python `remove` raises `KeyError`.

## Writing The Solution

Sanity checks first:

- Does a repeated `add` keep 1 copy?
- Does a `drop` of a missing name leave everything as it was, without a crash?
- Does an empty roster print `EMPTY`?

[[code-tabs]]

C++ uses `set<string>` and Java uses `TreeSet<String>`, so the names are sorted the whole time. Python and JavaScript have no sorted set in their standard library. They keep a plain set and sort it only at `show`. That is fine here, because a `show` prints all those names anyway. C reads every operation first, sorts the different names once, and keeps a present flag per name in a Fenwick tree.

## Testing / Reflection

Let's run the code on the first sample. Watch the roster after each line and the 2 lines printed.

[[visual:roster-dry-run]]

**Time complexity:** O(q log q) for the changes, since each `insert` or `erase` on a tree of at most q names is O(log q). Each `show` also pays for the names it prints, at most 5 · 10^4 in total. The brute force was O(q · n).

**Space complexity:** O(q) for the names in the set.

Interesting observations:

- **An ordered set is a sorted list that stays sorted.** You never call sort; the tree keeps the order after every change.
- **String order is dictionary order.** `ab` < `abc` because a prefix comes first, and `abcd` < `b` because the first letters differ.
- **Safe removes save you a check.** With `erase` or `discard` there is no need to ask "is it there?" first.

Common mistakes:

- Printing a `HashSet`, `LinkedHashSet` or `unordered_set`, whose order is not sorted.
- Calling Python `set.remove` on a name that may be missing.
- Printing an empty line instead of `EMPTY`.

Related problems in this chapter: `ticket-multiset-ops` (the same operations, but a name may be on the list more than once) and `top-and-bottom-board` (only the smallest and the largest value are needed).

Interview follow-ups:

- **What if `show k` should print only the first k names?** Stop the loop after k names. The set is already sorted, so this costs O(k).
- **What if names should print by length first, then alphabetically?** Give the set a comparator: in C++ a struct with `operator()`, in Java `new TreeSet<>(Comparator.comparing(String::length).thenComparing(s -> s))`.

**Revision card:** a roster with add, drop and sorted show: `set<string>` / `TreeSet<String>`, O(log n) per change, a loop prints in order. Insertion order (`LinkedHashSet`) and hash order (`unordered_set`) give WA; Python `remove` of a missing name gives RE.

**When you need "no repeats" and "in order" together, reach for set or TreeSet.**
