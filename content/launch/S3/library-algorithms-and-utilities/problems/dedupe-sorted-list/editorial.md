## Problem

**Turn a list of token numbers with repeats into the sorted list of different tokens, print its size and the list, then for every query `x` print the serial number of `x` in that list, or `ABSENT`.**

```
Input:
8 5
42 17 42 8 99 17 17 60
42
50
8
100
99

Output:
5
8 17 42 60 99
3
ABSENT
1
ABSENT
5
```

The 8 tokens have only 5 different values: 8, 17, 42, 60 and 99. Token 17 was written 3 times and token 42 twice, but each one appears once in the final list. In that list, 42 stands at serial number 3, 8 at serial number 1 and 99 at serial number 5. Nobody has token 50 or token 100, so those queries print `ABSENT`.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **The tokens come in any order.** The 2 desks wrote them down as donors arrived, so the list is not sorted.
- **A token can repeat.** A donor who visited both desks is written twice, or even 3 times. Repeats can be far apart in the list.
- **The final list has every token once, in increasing order.** We print how many there are, and then the list itself on 1 line.
- **A query asks for a serial number.** The serial number of `x` is its position in the final list, counting from 1. So the smallest token has serial number 1.
- **A query may name a token nobody has.** Then we print `ABSENT`. This is not an error; it happens in the samples.

The shape of the solution, before we know it:

```
read the tokens -> sort -> drop the repeats -> print -> answer each query with a search
```

> **Note:** "The serial number of `x` in a sorted list" is the same as "how many different tokens are smaller than `x`, plus 1". A binary search finds that count in O(log n). That is the job of `lower_bound` in C++ and `Arrays.binarySearch` in Java.

### Questions about the input

- How many tokens and queries? **Each up to 10^5.**
- How big is a token? **From 1 to 10^6.** It fits in an `int`, and nothing here is added up, so there is no overflow risk in this problem.
- Can a query be smaller than every token, or larger? **Yes.** Then the answer is `ABSENT`.

### Questions about the output

- How many lines? **2 + `q`.** The count, the list, then 1 line per query in the order of the queries.
- How is the list printed? **Values separated by single spaces, on 1 line.**
- What does a found query print? **A number from 1 to the count.**

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** the 8 tokens and 5 queries above → `5`, `8 17 42 60 99`, then `3 ABSENT 1 ABSENT 5`.

**Why this example?** The repeats of 42 are not next to each other: one is at the front and one is third. The 3 copies of 17 are spread out too, with 2 of them side by side. The queries cover a token in the middle (42), a missing value between 2 tokens (50), the smallest token (8), a missing value above every token (100) and the largest token (99).

**Example 2:** 4 tokens `5 5 5 5`, queries 5 and 4 → `1`, `5`, then `1 ABSENT`.

**Why this example?** Every token is the same. The final list has only 1 value. A program that forgets to cut the list after removing repeats prints a count of 4 here, as we will see.

**Example 3:** 3 tokens `1000000 1 500`, queries 1, 1000000 and 499 → `3`, `1 500 1000000`, then `1 3 ABSENT`.

**Why this example?** There are no repeats at all, and the tokens are the smallest and the largest allowed. The query 499 is 1 below a real token, so a search that only looks "near" the answer must still say `ABSENT`.

What did we do by hand? First we **sorted** the tokens in our head: 8, 17, 17, 17, 42, 42, 60, 99. Then we **crossed out every token that equals the one just before it**. That left 8, 17, 42, 60, 99. For a query we **looked for the token in the sorted list** and read its position.

Observations:

- After sorting, all copies of a value stand together in 1 block. So "drop the repeats" becomes "keep a value only when it differs from its left neighbour".
- The final list is sorted and has no repeats. So each value has exactly 1 position, and binary search can find it.
- A missing value still has a place where it would go. We must check that the value at that place really is `x`.

### Brute force

Let's first write something we are sure is correct. It follows the definition word for word.

```
vals = empty list
for each token t:
    if t is not in vals: add t to vals
sort vals
print len(vals) and vals
for each query x:
    walk vals from the start; if vals[i] == x, the answer is i + 1
    if nothing matched, the answer is ABSENT
```

This is clearly correct. Every token enters `vals` once, the list is sorted, and the walk finds the position by looking at every value. But it is slow twice over. The check "is `t` in `vals`" walks `vals`, so building the list is O(n^2): with 10^5 different tokens that is about 5 · 10^9 steps. Each query walks `vals` again: 10^5 queries on 10^5 values is 10^10 steps. We keep it only as a checker for small tests.

Now a faster idea that many people try first. C++ has `std::unique`, and its name sounds like "make the values unique". So why not call it on the raw list, then sort?

Let's try it on Example 1. The raw list is `42 17 42 8 99 17 17 60`. `unique` looks only at neighbours. The only neighbours that are equal are the 2 copies of 17 near the end, so it keeps `42 17 42 8 99 17 60`. Sorting that gives `8 17 17 42 42 60 99`, which has 7 values. **But this gives the wrong answer!** The count should be 5. The 2 copies of 42 were never neighbours, so `unique` never saw them as a repeat. The same goes for the first 17 and the later 17s.

So the order of the 2 calls matters. Sort first, so that equal values become neighbours. Only then does "remove equal neighbours" mean "remove every repeat".

> **Note:** `std::unique` removes only **consecutive** equal elements. It does not know about a copy that stands somewhere else. On a sorted range, every copy is consecutive, which is why the pattern is always `sort` first, then `unique`.

### Optimal

Here is the plan with library calls.

```
sort a
remove each value that equals the value just before it (keep the first of each block)
print the new size and the list
for each query x:
    i = first position with vals[i] >= x        # lower_bound
    if i < size and vals[i] == x: print i + 1
    else: print ABSENT
```

Why is this correct? After the sort, equal values form 1 block each, and the blocks come in increasing order. Keeping the first value of each block keeps every different value exactly once, still in increasing order. So `vals` is exactly the final list of the statement. For a query, `lower_bound` returns the first position whose value is at least `x`. If `x` is in the list, that position holds `x`, because no earlier value is `≥ x`. Its serial number is the position plus 1. If `x` is not in the list, the value at that position is bigger than `x`, or the position is past the end. Both cases fail the check `vals[i] == x`, so we print `ABSENT`.

**C++: `sort`, `unique`, `erase`, `lower_bound`.** The famous line is:

```cpp
sort(a.begin(), a.end());
a.erase(unique(a.begin(), a.end()), a.end());
```

`unique` does not shrink the vector. It cannot: it only gets 2 iterators, not the vector itself. It moves 1 copy of every value to the front and returns an iterator to the new end. The slots after that iterator still exist, and they hold leftover values. `erase` cuts them off. After this line `a.size()` is the number of different tokens.

For a query, `lower_bound(a.begin(), a.end(), x)` returns an iterator. `it - a.begin()` turns it into an index. Check `it != a.end()` before you read `*it`, because reading the end iterator is undefined behaviour. If `*it == x`, print the index plus 1.

What if you write `unique(a.begin(), a.end());` alone, on a line of its own, and keep using `a.size()`? Example 2 shows the damage. After `unique`, the vector `5 5 5 5` still has size 4. The front holds the 1 real value, and the 3 slots after it hold old values. The program prints the count 4 and the list `5 5 5 5`. **The size did not change, because nobody erased the tail.** In Example 1 the same mistake prints a count of 8 and the list `8 17 42 60 99 42 60 99`.

> **Note:** If you do not want to erase, keep the iterator instead: `int d = unique(a.begin(), a.end()) - a.begin();` is the number of different values, and from then on you must use `d`, never `a.size()`, and search only `a.begin()` to `a.begin() + d`. The compiler does not warn you when you drop the result of `unique`, so this bug stays silent until the output is wrong.

**Java: `Arrays.sort` and `Arrays.binarySearch`.** Java has no `unique`. The reference sorts the `int[]` with `Arrays.sort`, then does the same job as `unique` in 1 loop: it keeps a write position `d`, and copies `a[i]` to `a[d]` only when `a[i]` differs from the last kept value `a[d - 1]`. After the loop, the first `d` slots are the final list.

For a query, the reference calls `Arrays.binarySearch(a, 0, d, x)`. The range form matters: it searches only the first `d` slots and ignores the old values after them. The result is the index of `x` if `x` is there. If `x` is missing, the result is negative: it is `-(insertion point) - 1`. So "found" is simply "result `≥ 0`", and the serial number is the result plus 1. Searching the whole array instead, with `Arrays.binarySearch(a, x)`, is the Java form of the "forgot to erase" bug: the old tail is not sorted together with the front, and the search can land in it.

Why not `TreeSet<Integer>` in Java? It also removes repeats and keeps order, but it cannot tell you the position of a value in O(log n). You would need `headSet(x).size()`, and that walks every value below `x` in the tree, so it is O(n) per query. A sorted `int[]` with a binary search is both simpler and faster here.

**Python: `sort` and `bisect_left`.** The reference sorts the list and keeps a value only when it differs from the last kept one, the same idea as `unique`. In 1 line, `sorted(set(a))` gives the same final list. `bisect_left(vals, x)` is Python's `lower_bound`.

**JavaScript: a typed array.** `Int32Array.from(...).sort()` sorts as numbers. A plain array's `sort()` with no compare function compares the values as strings and puts 100 before 20, so be careful there.

There is one more tempting shortcut for the queries: just search the final list from the front. In Java that is `list.indexOf(x)`, and in C++ it is `std::find`. It is correct. But it is a linear search: a missing value is compared with every value in the list. Our tests have 7 · 10^4 different tokens and 7 · 10^4 queries that are all missing. That is about 4.9 · 10^9 comparisons. We measured the Java `indexOf` version at more than 5 seconds against a limit of 2 seconds. The binary search does about 17 steps per query instead.

> **Note:** A rule of thumb: any library call that "finds" something in an unsorted container, such as `find`, `count`, `indexOf`, `contains` on a list, or `Collections.frequency`, is a loop over the whole container. Only sorted ranges and trees give O(log n) searches.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Is the list sorted **before** the repeats are removed?
- After `unique`, is the tail erased, so that the size is the number of different tokens?
- In Java, does the search use the range form `binarySearch(a, 0, d, x)`?
- Is the iterator from `lower_bound` checked against `end()` before it is read?
- Does a found query print the position **plus 1**?
- Is all output built in 1 string and printed once?

[[code-tabs]]

The C++ code reads the tokens into a `vector<int>`, sorts it, and uses the `erase(unique(...))` line to drop the repeats. It prints the size and the values, then answers each query with 1 `lower_bound`. The Java code reads the numbers with a small hand-written reader over a `DataInputStream`, which is faster than `Scanner` by a wide margin. It sorts with `Arrays.sort`, compacts the array in 1 loop, and answers each query with `Arrays.binarySearch` on the first `d` slots. Both build the whole output in a `string` or a `StringBuilder` and print it once. The Python version sorts, compacts in the same way, and uses `bisect_left`.

## Testing / Reflection

Let's run the code on sample 1 and watch the sorted list, the kept values and the answers.

[[visual:donor-dry-run]]

After the sort the list is `8 17 17 17 42 42 60 99`. The first value, 8, is kept. Then 17 differs from 8, so it is kept. The next 2 copies of 17 equal the last kept value, so they are skipped. 42 is kept, its copy is skipped, and 60 and 99 are kept. The final list is `8 17 42 60 99`, with 5 values. Query 42: `lower_bound` lands on position 2, which holds 42, so the answer is 3. Query 50: it lands on position 3, which holds 60, not 50, so the answer is `ABSENT`. Query 8 lands on position 0, so the answer is 1. Query 100 lands past the end, so the answer is `ABSENT`. Query 99 lands on position 4, so the answer is 5.

**Time complexity:** O(n log n + q log n). The sort is O(n log n). `unique` and `erase` are 1 pass each, O(n). Each of the `q` queries is 1 binary search, O(log n).

**Space complexity:** O(n) for the array of tokens. The repeats are removed in place, with no second array.

Interesting observations:

- **`unique` needs neighbours.** Sort first, so every copy is next to the others.
- **`unique` does not change the size.** It returns the new end; `erase` from there to `end()` finishes the job.
- **A sorted list with no repeats turns "position of `x`" into a binary search.** `lower_bound` in C++, `Arrays.binarySearch` in Java, `bisect_left` in Python.
- **A failed binary search is not an error.** Check the value at the position, or the sign of Java's result.

How we tested it:

- The brute force, which builds the list by checking every token against the list so far, checked every small test.
- Lists where the copies of a value are far apart catch `unique` without a sort.
- Lists with many copies of a few values catch a missing `erase`: the count comes out too big.
- Queries below the smallest token, above the largest, and 1 away from real tokens check the "is it really `x`" test.
- 7 · 10^4 different tokens with 7 · 10^4 missing queries catch a linear search.

Common mistakes:

- Calling `unique` before `sort`.
- Ignoring the result of `unique` and keeping the old size.
- Searching the whole Java array instead of the first `d` slots.
- Reading `*it` when `lower_bound` returned `end()`.
- Printing the index without the `+ 1`.
- Using `indexOf` or `find` for each query.

Related problems in this chapter: `frequency-by-search` (sorted values and binary search, but counting copies instead of removing them) and `target-day-prefix` (`lower_bound` on a list of running totals).

Interview follow-ups:

- **What if we also need how many times each token was written?** Do not throw the copies away. After the sort, the size of each block is its count. In C++, `equal_range` on the sorted list (before `unique`) gives the block of a value, and its length is the count.
- **What if new tokens keep arriving between the queries?** A sorted array is costly to update, because each insert shifts values. A balanced tree with ranks, or a Fenwick tree over the token values, handles an insert and a rank query in O(log n) each.
- **What if the tokens were up to 10^18?** Nothing changes except the type: `long long` in C++ and `long[]` in Java. Sorting and binary search do not care how big the values are.
- **What if the query asks for the token with serial number `k`?** That is just `vals[k - 1]` in the final list, O(1).

**Revision card:** to get the different values of a list in order, sort it, then `a.erase(unique(a.begin(), a.end()), a.end())` in C++, or a 1-pass compaction in Java. The position of `x` is `lower_bound` (C++) or `Arrays.binarySearch(a, 0, d, x)` (Java), plus 1, after checking that the value there is `x`.

**Sort first so that copies become neighbours, then let `unique` and `erase` drop them, and let binary search answer every query.**
