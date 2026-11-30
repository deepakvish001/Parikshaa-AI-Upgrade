## Problem

**Keep a board of different integers under `insert v` and `erase v`, and for every `closest v` print the value on the board nearest to `v`, the smaller one on a tie, or `NONE` if the board is empty.**

```
Input:
10
insert 10
insert 4
insert 20
closest 7
closest 16
closest 11
erase 10
closest 12
closest 13
closest -100

Output:
4
20
10
4
20
4
```

The board holds 4, 10 and 20. For 7, both 4 and 10 are 3 away, so the smaller value 4 wins. For 16, 20 is 4 away and 10 is 6 away. For 11, 10 is nearest. After 10 is erased, 12 is 8 away from both 4 and 20, so 4 wins the tie. For 13, 20 is nearer, and for −100 only 4 is close.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **The board is a set.** Every value appears at most once. `insert v` of a value that is already there changes nothing, and `erase v` of a value that is not there changes nothing.
- **"Nearest" means the smallest distance `|w − v|`.** The value `v` itself counts if it is on the board: its distance is 0.
- **A tie goes to the smaller value.** If `v − a = b − v` for 2 values `a < v < b`, we print `a`.
- **`NONE` only when the board is empty.** If the board has at least 1 value, there is always a nearest one.
- **Values can be negative and huge.** They go from −2 · 10^9 to 2 · 10^9.

The shape of the solution, before we know it:

```
read q -> for each line: change the board, or find the nearest value -> print the answers in order
```

> **Note:** A single value fits in a 32-bit `int`, whose range is −2147483648 to 2147483647. But a **distance** between 2 values can be as large as `2 · 10^9 − (−2 · 10^9) = 4 · 10^9`. That does not fit. Compute every distance in a 64-bit type: `long long` in C++, `long` in Java.

### Questions about the input

- How many lines? **From 1 to 5 · 10^4.**
- How big is a value? **From −2 · 10^9 to 2 · 10^9**, for both the values on the board and the values we ask about.
- Can an `erase` name a value that is not on the board? **Yes.** Then nothing happens.

### Questions about the output

- How many lines? **1 for every `closest`**, in the same order.
- What is printed? **A value from the board**, never a distance, or the word `NONE`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** the 10 lines above → `4 20 10 4 20 4`.

**Why this example?** It has 2 ties, at 7 and at 12, and both must go to the smaller value. It has a query below every value on the board, at −100. And it erases a value in the middle, so the neighbours of 12 change from 10 and 20 to 4 and 20.

**Example 2:** insert −2000000000 and 1500000000, then ask for 1000000000, −1999999999 and 2000000000 → `1500000000 −2000000000 1500000000`.

**Why this example?** The gaps are huge. From 1000000000 to −2000000000 the distance is 3 · 10^9, more than an `int` can hold. If that distance is computed in `int`, it wraps around to a negative number, and the far value looks nearer. This example catches that bug in both directions.

**Example 3:** `closest 5` on an empty board, then `insert 5` twice, `erase 7`, `closest 100`, `erase 5`, `closest 5` → `NONE 5 NONE`.

**Why this example?** It shows the set rules. The 2nd insert of 5 does nothing, so 1 erase of 5 empties the board. The erase of 7 does nothing. And the empty board prints NONE at the start and at the end.

What did we do by hand for `closest 16` in Example 1? We did not measure the distance to every value. We looked at the board in sorted order, 4, 10, 20, and found where 16 would sit: between 10 and 20. Then we compared only those 2 neighbours.

Observations:

- Sort the board: `a_1 < a_2 < … < a_m`. Let `b` be the smallest value that is at least `v`, and let `a` be the largest value that is less than `v`.
- Every value to the left of `a` is even smaller, so it is even further from `v` than `a` is. Every value to the right of `b` is even larger, so it is further than `b`.
- So the answer is always `a` or `b`. If only 1 of them exists, it is the answer.
- If both exist, compare `v − a` and `b − v`. If `v − a ≤ b − v`, print `a`; this `≤` is what sends a tie to the smaller value.

Why is the second point true? Take any value `w < a`. Both `w` and `a` are below `v`, so `|w − v| = v − w` and `|a − v| = v − a`. Since `w < a`, `v − w > v − a`. So `w` is strictly further than `a` and can never win, not even a tie. The same argument works on the right of `b`. That is the whole proof, and it is the key fact of this problem: **in a sorted set, the nearest value to `v` is one of the 2 neighbours of the spot where `v` would go.**

### Brute force

Let's first write something we are sure is correct. Keep the board in a hash set. For every `closest v`, walk over all values and keep the best one.

```
for each closest v:
    best = none
    for w in board:
        if best is none or |w - v| < |best - v| or (|w - v| == |best - v| and w < best):
            best = w
    print best, or NONE
```

This is clearly correct. But the board can hold up to 5 · 10^4 values, and there can be about as many questions. That is up to `2.5 · 10^4 · 2.5 · 10^4 ≈ 6 · 10^8` distance checks. Far too slow in Python, and risky even in C++. We keep it to check the fast solution on small tests.

### Optimal

We need a container that keeps the board sorted while values come and go, and that finds "the spot where `v` would go" fast. That is exactly what this chapter gives us: C++ `set<int>` and Java `TreeSet<Integer>`. Insert, erase and search are all O(log n).

**C++: `set<int>` and `lower_bound`.** `board.lower_bound(v)` returns an iterator `it` to the smallest value that is **at least** `v`. That is our `b`. The value just before it, `*prev(it)`, is the largest value **less than** `v`. That is our `a`. There are 3 cases:

```
it = board.lower_bound(v)
if it == end():      the answer is *prev(it)        (every value is < v)
elif it == begin():  the answer is *it              (every value is >= v)
else:                compare v - *prev(it) with *it - v
```

Be careful with `prev(it)`. If `it` is `begin()`, there is no element before it, and `prev(begin())` is undefined behaviour. If `it` is `end()`, there is no element at `it`, and `*end()` is undefined behaviour. The 3 cases above check exactly these 2 positions before we touch them. The board is not empty here, so at least 1 of the 2 values exists.

> **Note:** `lower_bound(v)` is the first value `>= v` and `upper_bound(v)` is the first value `> v`. Here we want `lower_bound`, so that a value equal to `v` is found as `b` with distance 0. With `upper_bound`, a value equal to `v` would become `a` instead, which also works, but you must then think again about which side a tie belongs to. Pick 1 bound and reason it through.

**Java: `TreeSet<Integer>` with `floor` and `ceiling`.** Java gives both neighbours by name. `board.floor(v)` is the largest value `≤ v`, and `board.ceiling(v)` is the smallest value `≥ v`. Each returns `null` when there is none. If `v` is on the board, both return `v`, and the distance is 0, so the answer is `v`. The code is:

```java
Integer lo = board.floor(v), hi = board.ceiling(v);
if (lo == null) best = hi;
else if (hi == null) best = lo;
else best = ((long) v - lo <= (long) hi - v) ? lo : hi;
```

Remember the 4 Java neighbours: `floor` is `≤`, `ceiling` is `≥`, `lower` is `<`, and `higher` is `>`. In C++ the same 4 come from `lower_bound`, `upper_bound` and 1 step back with `prev`.

Now let's look at the 2 tempting wrong turns.

**Wrong turn 1: only look at `lower_bound`.** It feels natural: "find the first value at least `v`, that is the closest". Try it on the board {1, 10} with `closest 2`. `lower_bound(2)` is 10, at distance 8. **But this gives the wrong answer!** The value 1 is at distance 1. The value just below `v` is often the nearest one, and only looking up never sees it. Example 1 shows it too: for 7, `lower_bound` gives 10, but the right answer is 4.

**Wrong turn 2: the distance in `int`.** Run Example 2 with `int` distances. The board is {−2000000000, 1500000000} and `v = 1000000000`. Then `v − a = 3000000000`. That is bigger than 2147483647, so in a 32-bit `int` it wraps around and becomes `3000000000 − 4294967296 = −1294967296`. The other distance is `b − v = 500000000`. The comparison `−1294967296 ≤ 500000000` is true, so the program prints −2000000000, which is 3 · 10^9 away, instead of 1500000000, which is 5 · 10^8 away. In C++ signed overflow is undefined behaviour, so the result may be even stranger.

The fix is to do the subtraction in 64 bits. In C++, store the neighbours in `long long` first (`long long lo = *prev(it);`), and then `v − lo` is computed in `long long`. In Java, cast before you subtract: `(long) v - lo`. Writing `(long) (v - lo)` is wrong, because the subtraction already overflowed in `int` before the cast.

> **Note:** A cast only helps if it happens **before** the arithmetic. `(long long)(x - y)` and `(long)(x - y)` widen a value that is already broken. Write `(long long)x - y` or `1LL * x - y` in C++, and `(long) x - y` in Java, so that the subtraction itself runs in 64 bits.

Let's check the fixed plan on Example 2 by hand. For `v = 1000000000`, `lower_bound` finds 1500000000, and the value before it is −2000000000. In 64 bits the distances are 3000000000 and 500000000, so the answer is 1500000000. For `v = −1999999999`, `lower_bound` again finds 1500000000, at distance 3499999999, and the value before it, −2000000000, is only 1 away, so the answer is −2000000000. For `v = 2000000000`, every value is smaller, `lower_bound` returns `end()`, and the answer is the last value, 1500000000. All 3 match the expected output.

Why a tree and not a sorted array in C++ or Java? A sorted `vector` also gives `lower_bound` in O(log n). But an insert or erase in the middle must shift every later element, which is O(n) per line. A `set` or `TreeSet` is a balanced binary search tree: it changes only a few links per insert or erase, so every line stays O(log n), no matter where the value goes.

A smaller trap is the tie rule. If you write `v − a < b − v` instead of `≤`, a tie goes to `b`, the larger value. Example 1 catches it at once: for 7, that prints 10 instead of 4.

**Python: a sorted list and `bisect_left`.** Python has no sorted set. The reference keeps `vals`, a sorted list. `bisect_left(vals, v)` is the position of the first value `≥ v`, exactly like `lower_bound`. Insert uses `vals.insert(i, v)` and erase uses `vals.pop(i)`, both only after checking whether `v` is already at position `i`. Moving the later items costs O(n) per insert, but it is a fast memory copy, and with at most 5 · 10^4 values it stays well inside the limit. Python integers never overflow, so the distances need no care.

**JavaScript: a sorted array.** The same plan with a hand-written binary search and `splice`. The values and distances stay below 2^53, so plain numbers are exact.

**C: sort first, then a Fenwick tree.** C has no sorted set. The C reference reads every line first, sorts all values that appear, and marks the ones on the board in a Fenwick tree. If `t` values on the board are less than `v`, the `t`-th of them is `a` and the `(t + 1)`-th is `b`.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Does `insert` of a value already on the board leave the board unchanged? (`set::insert` and `TreeSet.add` already do this.)
- Does `erase` of a missing value do nothing, without a crash? (`set::erase(value)` returns 0; `TreeSet.remove` returns `false`.)
- Do we never dereference `end()` and never call `prev(begin())`?
- Are both distances computed in 64 bits?
- Does a tie go to the smaller value, with `≤`?
- Is the empty board answered with NONE before any search?

[[code-tabs]]

The C++ and Java code have the same loop: read the operation and the value, then insert, erase, or answer. In C++ the neighbours are copied into `long long` variables before the subtraction, so the comparison is exact. The answers go into 1 `string` that is printed once. In Java, `floor` and `ceiling` return `Integer` objects that may be `null`; the code checks both before it unboxes them, and casts to `long` before subtracting. A `StringBuilder` collects the output.

## Testing / Reflection

Let's run the code on Example 1 and watch the sorted board.

[[visual:closest-dry-run]]

The 3 inserts build the sorted list 4, 10, 20. For 7, the first value at least 7 is 10, and the value before it is 4. Both are 3 away, so 4 wins. For 16, the neighbours are 10 and 20; 20 is 4 away and 10 is 6 away, so 20. For 11, the neighbours are 10 and 20 again, and 10 is only 1 away. Then 10 is erased and the board is 4, 20. For 12, the neighbours are 4 and 20, both 8 away: 4. For 13, 20 is 7 away and 4 is 9 away: 20. For −100, the first value at least −100 is 4 at position 0, and there is nothing before it, so the answer is 4.

**Time complexity:** O(q log q). Every line does 1 search, plus at most 1 insert or 1 erase, each O(log q) in a balanced tree. (The Python and JavaScript versions pay O(q) for moving list items on insert and erase, but that is a fast memory copy.)

**Space complexity:** O(q) for the board.

Interesting observations:

- **In a sorted set, the nearest value is next door.** Only the 2 neighbours of the spot where `v` would go can win.
- **`lower_bound` gives 1 neighbour; `prev` gives the other.** In Java, `floor` and `ceiling` give both, as `null` or a value.
- **Values fit in 32 bits, differences may not.** Whenever you subtract 2 inputs, check the largest possible result.

How we tested it:

- The brute force, which tries every value, checked all small tests, with values from −10 to 10 so that ties and repeats are common.
- Tests on a grid of even steps ask exactly halfway between 2 values, which catches a tie sent to the larger value.
- Tests with values near −2 · 10^9 and 2 · 10^9 and questions in between make the gaps larger than an `int` can hold, which catches 32-bit distances.
- Random tests catch the solution that only looks at `lower_bound`, because the value below is often nearer.
- Tests insert values that are already there and erase values that are not, which checks the set rules.

Common mistakes:

- Comparing only with `lower_bound(v)` or only with `ceiling(v)`.
- Computing `v − a` in `int`, or casting after the subtraction.
- Sending a tie to the larger value with `<` instead of `≤`.
- Dereferencing `end()` or calling `prev(begin())`.
- Unboxing a Java `null` from `floor` or `ceiling` into an `int`.
- Printing the distance instead of the value.

Related problems in this chapter: `floor-price-lookup` (only the largest value at most `v`, on a fixed list) and `k-nearest-after-updates` (the `k` nearest values instead of 1, on a board that changes).

Interview follow-ups:

- **What if a tie should go to the larger value?** Change `≤` to `<` in the comparison. Everything else stays.
- **What if the board can hold the same value many times?** Use `multiset<int>` in C++, or a `TreeMap` from value to count in Java. The nearest value does not depend on how many copies it has, so the search is the same; only erase must remove 1 copy.
- **What if we want the nearest value strictly different from `v`?** Use `lower` and `higher` in Java, or `prev(lower_bound(v))` and `upper_bound(v)` in C++, so that `v` itself is skipped.
- **What if we want the distance to the nearest value instead of the value?** Return `min(v − a, b − v)` as a 64-bit number. The proof is the same.
- **What if all questions come after all inserts and erases?** Then the board is fixed. Sort it once into an array and answer each question with 1 binary search; no tree is needed.

**Revision card:** nearest value to `v` in a changing set: C++ `set` with `it = lower_bound(v)` and `prev(it)`, Java `TreeSet` with `floor(v)` and `ceiling(v)`; only those 2 neighbours can win. Compute both distances in 64 bits (`long long`, `(long) v - lo`), send a tie to the smaller value with `≤`, and check `begin()`, `end()` and `null` before you use them.

**The nearest value always sits right next to the spot where `v` would go, so look both ways and subtract in 64 bits.**
