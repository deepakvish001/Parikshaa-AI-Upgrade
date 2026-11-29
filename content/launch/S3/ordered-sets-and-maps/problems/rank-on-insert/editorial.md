## Problem

**Different values arrive in a fixed order; for each value, print how many of the values that arrived before it are smaller.**

```
Input:
6
40 10 70 20 60 30

Output:
0 0 2 1 3 2
```

40 comes first, so nobody is before it: 0. 10 is smaller than 40: 0. 70 is larger than both 40 and 10: 2. 20 is larger only than 10: 1. 60 is larger than 40, 10 and 20, but not 70: 3. 30 is larger than 10 and 20: 2.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **The values are all different.** No 2 players have the same score. So for any 2 values, one is strictly smaller.
- **Only earlier values count.** For the value at position `i`, we look at positions 1 to `i - 1`. A smaller value that arrives later does not count for it.
- **"Smaller" is strict.** Since values are different, "smaller" and "not larger" mean the same thing here, so there is no equal case to worry about.
- **We print a count, not a place.** The 1st answer is always 0. If a value is the smallest so far, its answer is 0, not 1.
- **The answer for position `i` is from 0 to `i - 1`.**
- **All answers go on 1 line, separated by spaces.**

The shape of the solution, before we know it:

```
read n and the values -> for each value: count the smaller earlier values, then remember this value -> print the counts
```

> **Note:** The answers look "online": each one depends only on the values before it. But the whole input is given to us at once, and nobody waits for answer 1 before sending value 2. So we are allowed to read every value first and then answer. This freedom is what makes the Java solution possible, as we will see.

### Questions about the input

- How many values? **From 1 to 8 · 10^4.**
- How big is a value? **From 1 to 10^9.** That fits in a 32-bit `int`, whose largest value is 2147483647. We only compare values, never add them.
- Are the values different? **Yes, always.**

### Questions about the output

- How many numbers? **Exactly `n`**, on 1 line.
- How big is an answer? **At most `n - 1`**, so it fits in an `int`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** `40 10 70 20 60 30` → `0 0 2 1 3 2`.

**Why this example?** The values jump up and down, so the answers are neither always growing nor always 0. 70 and 60 arrive late and sit high, 10 arrives early and sits low. Each answer needs a real look at the earlier values.

**Example 2:** `1 2 3 4 1000000000` → `0 1 2 3 4`.

**Why this example?** Every new value is larger than all earlier ones, so the answer for position `i` is `i - 1`, the largest possible. This is also the input that hurts slow counting the most, because each count has the most to count. It also uses the largest value 10^9.

**Example 3:** `1000000000 999999999 5 1` → `0 0 0 0`.

**Why this example?** Every new value is the smallest so far, so every answer is 0. A solution that prints a 1-based place prints 1 here, and a solution that counts later values too prints 3 for the 1st value.

What did we do by hand? For each value we looked back at the earlier values and counted the smaller ones. A smarter hand keeps the earlier values **sorted** on a strip of paper. Then the count is just "how many values on the strip are to the left of where the new value goes". After answering, we write the new value into its place on the strip.

Observations:

- The strip changes in only 1 way: 1 new value is inserted.
- The question is always the same: how many values on the strip are below `v`? This is called the **rank** of `v`, or its order.
- So we want a sorted container that can both insert a value and tell the rank of a value, each in O(log n).

### Brute force

Let's first write something we are sure is correct. For each value, walk all earlier values.

```
for i from 1 to n:
    count = number of j < i with v[j] < v[i]
    print count
```

This is clearly correct. But it does about `n^2 / 2` comparisons. With `n = 8 · 10^4` that is about 3.2 · 10^9. Even C++ needs seconds for that, and Python needs much longer.

Here is a tempting shortcut. Sort all the values once. The position of `v` in the sorted list is the number of values smaller than `v`. One binary search per value, O(n log n) in total. Let's try it on Example 1. The sorted list is 10 20 30 40 60 70. The position of 40 is 3, so the 1st answer is 3. **But this gives the wrong answer!** The 1st answer must be 0: when 40 arrives, nothing is before it. The full sorted list also counts 10, 20 and 30, which arrive later. Sorting everything answers "how many values are smaller in the whole input", not "how many **earlier** values are smaller". We must count only the values that have arrived so far. Keep this idea in your pocket, though; it comes back in the Java solution.

Now let's use the chapter's tools. Keep the earlier values in a C++ `set<int>`. `seen.lower_bound(v)` finds, in O(log n), the first earlier value that is at least `v`. Every value before that position is smaller than `v`. So the answer is the number of steps from `seen.begin()` to that position: `distance(seen.begin(), seen.lower_bound(v))`. In Java the same idea is `seen.headSet(v).size()`, the size of the view of all values below `v`.

Both look like O(log n), and both are wrong in a quiet way: they are O(k), where `k` is the answer. A `set` iterator can only step 1 node at a time, so `distance` walks `k` nodes. A Java `headSet` is a view with no stored size, so `size()` walks the view and counts. On rising values, like Example 2, the `k`-th line walks `k - 1` nodes, and the total is again about 3.2 · 10^9 steps. We timed both programs on 8 · 10^4 values: each one was still running after 10 seconds.

> **Note:** A balanced search tree as given by `std::set`, `TreeSet` or `TreeMap` answers "where would `v` go?" in O(log n). It does **not** answer "how many elements come before that place?" in O(log n). For that, each node must also store the size of its subtree. Neither standard library offers such a tree.

### Optimal

**C++: an order statistics tree from `__gnu_pbds`.** GCC ships an extra library called "policy-based data structures". Its `tree` keeps a balanced search tree like `std::set`, and with the policy `tree_order_statistics_node_update` every node also stores the size of its subtree. That gives 2 new calls:

- `order_of_key(v)`: how many elements are **strictly smaller** than `v`, in O(log n).
- `find_by_order(k)`: an iterator to the element with exactly `k` smaller elements, the `k`-th smallest counting from 0, in O(log n).

Here is how `order_of_key(v)` works. Start at the root and go down as if searching for `v`. Every time the search turns **right**, everything in the left subtree, plus the node itself, is smaller than `v`. So we add the left subtree's size plus 1. When the search turns left, we add nothing. The path has O(log n) nodes, so the count costs O(log n). The tree updates the stored sizes during every insert, also in O(log n).

A small example: say the tree holds 10, 20, 40, 60 and 70, with 40 at the root, 10 and 20 on its left, and 60 on its right with 70 as the right child of 60. Ask `order_of_key(65)`. At 40, 65 is larger, so we turn right and add the left size 2 plus 1: the count is 3. At 60, 65 is larger again, so we turn right and add 0 plus 1, because 60 has no left child: the count is 4. At 70, 65 is smaller, so we turn left and add nothing. There is no left child, so we stop with 4, and indeed 10, 20, 40 and 60 are below 65.

The declaration is long, so we give it a name:

```cpp
#include <ext/pb_ds/assoc_container.hpp>
#include <ext/pb_ds/tree_policy.hpp>
using namespace __gnu_pbds;
typedef tree<int, null_type, less<int>, rb_tree_tag, tree_order_statistics_node_update> ordered_set;
```

`int` is the key, `null_type` means "no mapped value", so it acts like a set. `less<int>` is the order, and `rb_tree_tag` asks for a red-black tree. Then the loop is 2 calls per value: print `seen.order_of_key(v)`, then `seen.insert(v)`.

> **Note:** `__gnu_pbds` is a **GCC extension**, not standard C++. It works with g++, which almost every judge uses, but not with MSVC. Some people write `less_equal<int>` to keep duplicates; that breaks `find` and `erase`. If values can repeat, store pairs `(value, index)` instead, which are always different.

**Java: read everything, then a Fenwick tree.** Java has no order statistics tree, and `headSet(v).size()` is O(k), as we saw. So the Java reference uses the freedom from the 1st note: it reads all values first. Then it brings back the idea that failed above, sorting everything, but uses it for a different job. Sorting does not give the answer. It gives each value a **place** from 1 to `n`: the smallest value gets place 1, the largest gets place `n`. Since the values are different, every place belongs to exactly 1 value, and `Arrays.binarySearch(sorted, v) + 1` finds it.

Now think of `n` boxes numbered by place, all empty at the start. When a value arrives, we ask "how many boxes with a number below `p` are already marked?", and then we mark box `p`. The marked boxes are exactly the earlier values, and a box below `p` holds a smaller value. So the count is the answer.

A **Fenwick tree** (also called a binary indexed tree) does both jobs in O(log n). It is 1 array `tree[1..n]`, where `tree[j]` stores how many marked boxes lie in a block of length `j & -j` ending at `j`. Here `j & -j` is the lowest set bit of `j`.

- `prefix(j)` adds `tree[j]`, then removes the lowest bit from `j`, and repeats until `j` is 0. The blocks it visits cover 1 to `j` exactly once.
- `bump(j)` adds 1 to `tree[j]`, then adds the lowest bit to `j`, and repeats while `j ≤ n`. These are exactly the blocks that contain box `j`.

Each loop changes 1 bit of `j`, so each runs at most about 17 times for `n = 8 · 10^4`. The answer for a value at place `p` is `prefix(p - 1)`.

Let's be honest about the trade. The Fenwick solution needs all values in advance. If the values truly arrived one at a time, with each answer needed before the next value is sent, Java would need a hand-written balanced tree with subtree sizes. For this problem the input is all there, so the offline method is correct and short.

**Python, JavaScript and C: the same as Java.** None of them has an order statistics tree in its standard library, so all 3 sort a copy, find each value's place with a binary search and use a Fenwick tree. In JavaScript an `Int32Array` sorts numbers by value; a plain `Array` would sort them as strings unless you pass a compare function.

Why is this correct? For the C++ version, before line `i` the tree holds exactly the values from positions 1 to `i - 1`, and `order_of_key(v)` counts the ones below `v`. For the Fenwick version, before line `i` the marked boxes are exactly the places of positions 1 to `i - 1`. A box below `p` holds a value smaller than `v`, and every smaller earlier value has its box below `p`. So `prefix(p - 1)` counts exactly the smaller earlier values.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Do we answer **before** inserting the new value, so it does not count itself?
- In C++, is it `order_of_key(v)`, which counts strictly smaller values, and are both `pb_ds` headers included?
- In Java, is each value's place `binarySearch + 1`, and is the answer `prefix(p - 1)`, not `prefix(p)`?
- Does the 1st answer come out as 0?
- Are the answers printed on 1 line, separated by spaces, with 1 print at the end?

[[code-tabs]]

The C++ loop reads 1 value, appends `order_of_key(v)` to the output string, then inserts `v`. The Java program reads all numbers with a small hand-written reader on a `DataInputStream`, which handles 1 long line of numbers quickly, sorts a copy, and then runs the same loop with `prefix` and `bump`. The Python version does the same with `sorted` and `bisect_left`, keeps the answers in the list `out`, and joins them at the end.

## Testing / Reflection

Let's run the Python reference on Example 1 and watch the Fenwick tree after every step.

[[visual:rank-dry-run]]

The sorted values are 10, 20, 30, 40, 60, 70, so the places are: 40 → 4, 10 → 1, 70 → 6, 20 → 2, 60 → 5, 30 → 3. Value 40 asks for boxes 1 to 3: none is marked, so it prints 0, then marks box 4. Value 10 asks for boxes up to 0, which is nothing: 0, then marks box 1. Value 70 asks for boxes 1 to 5: boxes 1 and 4 are marked, so it prints 2, then marks box 6. Value 20 asks for box 1: 1, then marks box 2. Value 60 asks for boxes 1 to 4: boxes 1, 2 and 4 are marked, so 3, then marks box 5. Value 30 asks for boxes 1 to 2: 2. The output is 0 0 2 1 3 2.

**Time complexity:** O(n log n). In C++ each value costs 1 `order_of_key` and 1 `insert`, both O(log n). In the other languages the sort costs O(n log n), and each value costs 1 binary search, 1 `prefix` and 1 `bump`, each O(log n).

**Space complexity:** O(n) for the tree, or for the sorted copy and the Fenwick array.

Interesting observations:

- **Finding a place and counting before it are different problems.** `std::set` and `TreeSet` solve the 1st in O(log n), but the 2nd in O(k).
- **A stored subtree size turns a search tree into a rank tree.** That is all `tree_order_statistics_node_update` adds.
- **Sorting everything is the wrong answer but the right tool.** It cannot answer the question by itself, but it turns huge values into places from 1 to `n`, and a Fenwick tree counts places.
- **Offline is a choice you may make** whenever all the input is available before the first answer is needed.

How we tested it:

- The brute force, which compares each value with all earlier values, checked every small test.
- Rising values make every answer as large as possible, which catches `distance` over a `set` and `headSet(v).size()`.
- Falling values make every answer 0, which catches a 1-based place and the count over the whole input.
- Zigzag values and nearly sorted values check the Fenwick tree away from the simple cases.
- Values near 10^9 check that nothing assumes small values.

Common mistakes:

- Counting with `distance(seen.begin(), seen.lower_bound(v))` or `headSet(v).size()`, which are O(k).
- Sorting all values and printing each value's position, which counts later values too.
- Printing a 1-based place: `order_of_key(v) + 1`, or `prefix(p)` after marking `p`.
- Inserting the new value before counting.
- Using `less_equal` in a `pb_ds` tree and then calling `erase`.

Related problems in this chapter: `count-in-range-map` (counting values in a range by walking a few keys) and `running-median-sets` (2 sorted halves that give the middle value).

Interview follow-ups:

- **What if we need how many earlier values are larger?** Before line `i` there are `i - 1` earlier values, so the answer is `i - 1` minus the smaller count.
- **What is the sum of all the "larger earlier" counts?** That is the number of inversions of the sequence: pairs `j < i` with `v[j] > v[i]`. The same tree finds it in O(n log n).
- **What if values can repeat?** With `pb_ds`, store `(value, index)` pairs and call `order_of_key({v, -1})`. With the Fenwick tree nothing changes: equal values share 1 place from `bisect_left`, and `prefix(p - 1)` still counts only strictly smaller ones.
- **What if after each value we must print the 3rd smallest so far?** In C++ that is `*seen.find_by_order(2)`. With a Fenwick tree, walk down the bits to find the smallest place whose prefix count reaches 3.

**Revision card:** for each new value, the number of earlier values below it: in C++ use a `__gnu_pbds` tree with `tree_order_statistics_node_update` and print `order_of_key(v)` before `insert(v)` (a GCC extension). In Java read all values, sort a copy for places 1 to `n`, and use a Fenwick tree: print `prefix(p - 1)`, then `bump(p)`. Never `distance` on a `set` or `headSet(v).size()`: both are O(k).

**A search tree knows where a value goes; only a tree that stores sizes knows how many came before it.**
