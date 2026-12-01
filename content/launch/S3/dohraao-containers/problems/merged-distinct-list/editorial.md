## Problem

**Price lists from `m` shops arrive one after another. After each list, print how many different prices have been seen so far, the smallest and the largest. At the end, print every different price in increasing order.**

```
Input:
3
4 250 120 250 300
2 120 90
3 400 300 90

Output:
3 120 300
4 90 300
5 90 400
90 120 250 300 400
```

The 1st shop sends 250, 120, 250 and 300. The price 250 comes 2 times but counts once, so there are 3 different prices, from 120 to 300. The 2nd shop adds only 1 new price, 90, which is the new smallest. The 3rd shop adds only 400, the new largest. The last line lists the 5 different prices from low to high.

## Understand The Problem

This is a revision problem. The statement does not tell you which container to use. Choosing it is half the work, so let's read slowly and list exactly what the program must do.

Break the statement into parts:

- **A price that comes again counts once.** Inside 1 list and across lists. 250 in the 1st list and 250 again later is still 1 price.
- **The lines are about everything so far, not about the last list alone.** After the 2nd shop we count the prices of shops 1 and 2 together.
- **Prices only arrive.** No price is ever removed. So the count can only grow, the smallest can only go down, and the largest can only go up.
- **Every list has at least 1 price.** So after the 1st list the smallest and the largest always exist.
- **The last line is sorted from low to high**, with each different price once.

The shape of the solution, before we know it:

```
for each list: add its prices to "what we have seen" -> print count, smallest, largest
at the end: print what we have seen, in increasing order
```

> **Note:** Before you pick a container, write down the operations the program needs, and how often. Here they are: "add a price, ignoring repeats" (up to 6 · 10^4 times), "how many, smallest, largest" (once per list, up to 10^4 times), and "everything in order" (once). The best container is the one that makes the frequent operations cheap.

### Questions about the input

- How many lists? **From 1 to 10^4.**
- How many prices in all? **At most 6 · 10^4**, and every list has at least 1.
- How big is a price? **From 1 to 10^6 paise.** We only compare prices and never add them, so a plain `int` is safe in every language.

### Questions about the output

- How many lines? **Exactly `m + 1`**: 1 per list, then the final list.
- What is on a list line? 3 numbers: the count, the smallest and the largest.
- What is on the last line? Every different price once, from low to high, separated by spaces.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work a few small cases by hand, and watch what our hands do.

**Example 1:** the sample above → `3 120 300`, `4 90 300`, `5 90 400`, then `90 120 250 300 400`.

**Why this example?** It has a repeat inside 1 list (250 twice) and repeats across lists (120, 300 and 90 come again). The smallest changes on line 2 and the largest on line 3. And the input order of the prices, 250, 120, 300, 90, 400, is far from sorted, so a program that prints the prices in the order it stored them fails on the last line.

**Example 2:** shops send `500 500 500`, then `500` → `1 500 500`, `1 500 500`, then `500`.

**Why this example?** Every price is the same. The count must stay 1, and the smallest and the largest are the same number. A program that counts arrivals instead of different prices prints 3 and then 4.

**Example 3:** 1 shop sends `9 90 900 9000 90000` and a 2nd sends `10 100 1000` → `5 9 90000`, `8 9 90000`, then `9 10 90 100 900 1000 9000 90000`.

**Why this example?** It checks that "increasing order" means order by value. If you sort these numbers as text, you get `10 100 1000 9 90 900 9000 90000`, because the text "10" comes before the text "9". JavaScript's default `sort()` does exactly that.

What did our hands do? We kept a little list of the different prices seen so far. For each new price we asked "have I seen it already?" If not, we wrote it down and checked whether it was a new smallest or a new largest. At the end of a list we read off 3 numbers. At the very end we wrote the list out from low to high.

Observations:

- The most frequent question is "have I seen this price?" It is asked once per price, up to 6 · 10^4 times.
- The smallest and the largest are needed once per list, up to 10^4 times.
- Sorted order is needed only once, at the end.
- Because nothing is ever removed, the smallest and the largest can be kept in 2 plain variables. They never need to "go back" to an older value.

### Which tool and why

This is the heart of a revision problem, so let's compare the candidates by the operations we listed.

| Container | "seen this price?" | count, smallest, largest | everything in order |
|---|---|---|---|
| plain list or `vector` | O(D) walk | O(D) walk | sort once |
| hash set + 2 variables | O(1) on average | O(1) | sort once, O(D log D) |
| ordered set | O(log D) | O(1) or O(log D) | walk it, O(D) |

Here `D` is the number of different prices so far, at most 6 · 10^4.

- **A plain list** makes the frequent question slow. With 6 · 10^4 different prices, that is up to about 1.8 · 10^9 comparisons. Too slow.
- **A hash set** (`unordered_set`, `HashSet`, Python `set`, JavaScript `Set`) answers "seen?" in O(1) on average. It does not know its smallest or largest, but we can keep those in 2 variables, because prices only arrive. It does not keep any order either, so we must sort once at the end.
- **An ordered set** (C++ `set`, Java `TreeSet`) answers every question by itself. Insert ignores repeats, the size is the count, the 1st element is the smallest, the last is the largest, and walking it gives sorted order. Every step is O(log D).

Both the hash set and the ordered set are fast enough here. The ordered set wins on simplicity: there is no extra variable to forget and no sort at the end. The hash set wins only if we cared about the last bit of speed.

There is a 4th tool, special to this problem: the prices are at most 10^6. An array of 10^6 + 1 flags, where `seen[p]` says whether `p` has appeared, is a perfect set for small numbers. Our C reference uses it, because C has no set type. Walking the flags from 1 to 10^6 also gives sorted order for free.

> **Note:** "Which container?" has a quick test. Say the operations aloud. If you hear "smallest", "largest", "next bigger" or "in order", think ordered set. If you hear only "seen it?" or "how many times?", think hash set. If the values are small integers, think plain array.

### Brute force

First something we are sure is correct. Keep the different prices in a plain list. For each price, walk the list to see if it is there, and append it if not. After each shop, compute the count, the smallest and the largest by walking the list again. At the end, sort the list.

```
kept = empty list
for each shop:
    for each price p: if p is not in kept: append p
    print len(kept), min(kept), max(kept)
print sorted(kept)
```

This is clearly correct, and it is how our `brute` checks the small tests. But the "is it there?" walk costs up to `D` steps, and we do it for every price. With 6 · 10^4 different prices, that is about 1.8 · 10^9 steps. Too slow for the big tests.

A different slow idea is easy to fall into in C++. Keep the prices in a `vector`, and after each shop `sort` it and `unique` it, so the count is the size, the smallest is the front, and the largest is the back. That looks neat. But it sorts up to 6 · 10^4 numbers after each of up to 10^4 shops, about 10^10 steps in all. Sorting is an "at the end" tool, not an "after every step" tool.

### Optimal

Use an ordered set. Here is the plan:

```
prices = empty ordered set
for each shop:
    for each price p: insert p into prices    (a repeat changes nothing)
    print size(prices), first(prices), last(prices)
print every element of prices, from first to last
```

Why is this correct? An ordered set holds each value at most once, so after the inserts it holds exactly the different prices of all shops so far. Its size is their count. It keeps its elements sorted, so its 1st element is the smallest and its last element is the largest. Walking it from the 1st to the last element visits every different price once, in increasing order. That is the last line.

Each insert costs O(log D), so all prices cost O(N log D), where `N` is the total number of prices. Reading the smallest and largest is O(1) in C++ and O(log D) in Java. The final walk is O(D).

Now the tempting wrong turn. Many people reach for the hash set first, since "different prices" sounds like a hash set problem. They keep 2 variables for the smallest and the largest, and that part is right. Then, at the end, they print the set with a for-each loop. **But this gives the wrong answer!** On Example 1, our C++ program with `unordered_set<int>` printed `400 90 300 120 250` (GCC on our machine). Every per-shop line was right; only the last line was wrong. A hash set stores values in buckets chosen by the hash, and its for-each visits the buckets in their own order. That order is neither sorted nor the input order, and it can change between compilers and runs. If you use a hash set, you must copy it into an array and sort it before printing.

Java's `HashSet<Integer>` is even trickier. For small numbers, its order often *looks* sorted, because the hash of an `Integer` is the number itself. A test with small prices passes, and a test with large prices fails. Never trust the order of a hash set.

Now let's look at each language, because this chapter is about knowing the library well.

**C++: `set<int>`.** `insert(p)` adds `p` if it is not there; it returns a pair whose `.second` is `false` for a repeat. `size()` is the count, `*begin()` is the smallest, and `*rbegin()` is the largest. Both are O(1). A range-for walks it in increasing order. Never call `*begin()` on an empty set: it is undefined behaviour. Here every shop has at least 1 price, so the set is never empty when we read it.

There is one more trap, and it is a famous one. To search a `set`, use the **member** function `prices.lower_bound(p)`, which is O(log D). The **free** function `std::lower_bound(prices.begin(), prices.end(), p)` compiles too, and gives the same answer. But it was written for arrays. A `set` iterator can only move 1 step at a time, so the free function walks the set node by node: O(D) for each call. In a loop over 6 · 10^4 prices, that is about 1.8 · 10^9 steps, and the program is far too slow. The same is true of `std::find` on a set; use `prices.count(p)` or `prices.find(p)` instead.

**Java: `TreeSet<Integer>`.** `add(p)` returns `false` for a repeat. `size()` is the count. `first()` and `last()` give the smallest and the largest, in O(log D). On an empty set they throw `NoSuchElementException`, while `pollFirst()` and `pollLast()` return `null`. A for-each walks a `TreeSet` in increasing order. The Java reference reads numbers with a small hand-written reader over `DataInputStream` and collects the output in 1 `StringBuilder`.

If you prefer `HashSet<Integer>`, keep 2 `int` variables for the smallest and the largest, and at the end copy the set into an `int[]` and call `Arrays.sort`. That is also correct.

**Python: `set` or `dict`.** Python has no ordered set in its standard library. Our reference uses a `dict` as a hash set, mapping each price to the list where it first appeared. `len(first)` is the count, 2 variables hold the smallest and the largest, and `sorted(first)` gives the last line, once.

**JavaScript: `Set`.** It keeps the values in the order they were added, which is not sorted order. Keep the smallest and the largest in 2 variables. At the end, spread the set into an array and sort it with `(a, b) => a - b`. Plain `sort()` compares numbers as text, which is exactly the Example 3 mistake.

**C: an array of flags.** `seen[p]` is 1 once price `p` has appeared. A counter and 2 variables do the rest, and a loop from 1 to 10^6 prints the final list in order.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Does a repeated price leave the count unchanged?
- Are the 3 numbers on a line about all shops so far, not only the last one?
- Is the smallest read from the front of the set and the largest from the back?
- Is the last line in increasing order by value, not by text and not in hash order?
- Is every search on the set done with its member functions, not with `std::lower_bound` or `std::find`?
- Is all output collected in 1 buffer and printed once?

[[code-tabs]]

The C++ and Java code follow the plan line by line. For each shop they insert every price, and then they print the size, the 1st element and the last element of the set. At the end they walk the set once to print the last line. In C++ that is `set<int>` with `*begin()` and `*rbegin()`, and the output is built in 1 `string`. In Java it is `TreeSet<Integer>` with `first()` and `last()`, and a `StringBuilder`. The Python version uses a `dict` as a hash set, keeps the smallest and the largest in 2 variables, and sorts once at the end.

## Testing / Reflection

Let's run the Python code on a small input: 3 shops with the prices `40 15 40`, then `60 15`, then `5 60`. Watch the prices that are new, the 2 variables, and each printed line.

[[visual:mandi-dry-run]]

The 1st shop brings 40 and 15. The 2nd 40 is a repeat and changes nothing. So line 1 is `2 15 40`. The 2nd shop brings 60, a new largest; 15 is a repeat. Line 2 is `3 15 60`. The 3rd shop brings 5, a new smallest; 60 is a repeat. Line 3 is `4 5 60`. The last line is `5 15 40 60`.

**Time complexity:** O(N log D) with an ordered set, where `N` is the number of prices (at most 6 · 10^4) and `D` the number of different ones. Each insert is O(log D), each line is O(1) in C++ (O(log D) in Java), and the final walk is O(D). With a hash set it is O(N) on average plus 1 sort, O(D log D). With the C flag array it is O(N + 10^6).

**Space complexity:** O(D) for the set, plus the output.

Interesting observations:

- **Because prices only arrive, the smallest and the largest are easy.** 2 variables are enough. If prices could also be removed, the 2 variables would break, and only an ordered set (or a multiset, if copies matter) would still work.
- **A hash set has no useful order.** Its for-each order depends on buckets, not on values or input order.
- **Sorting once at the end is cheap; sorting after every step is not.** The same `sort` call is O(D log D) once, but O(m · D log D) if it sits inside the loop.
- **Free algorithms need the right iterators.** `std::lower_bound` is O(log n) on an array and O(n) on a `set`.

How we tested it:

- The brute force, with its plain list, checked every small test.
- Every test with more than a few large prices catches the hash-order mistake on the last line.
- Tests with 10^4 shops and 6 · 10^4 different prices make the sort-after-every-shop program and the `std::lower_bound` program run far past their limit.
- Rising and falling prices check that the smallest and the largest move at the right moments.
- A test with prices like 9, 10, 90 and 100 catches sorting by text.

Common mistakes:

- Counting every arriving price instead of the different ones.
- Printing a hash set with a for-each and calling it sorted.
- Sorting numbers as text in JavaScript.
- Calling `std::lower_bound` or `std::find` on a `set` instead of its member functions.
- Sorting the whole collection after every shop.
- Calling `*begin()` or `first()` on an empty set.

Related problems in this chapter: `plate-stack-max` (the largest so far after every step again, but there things also leave, so 1 variable is not enough) and `top-k-frequent` (counting words with a hash map and keeping a sorted view of them).

Interview follow-ups:

- **What if a shop can also withdraw a price?** Then the 2 variables are not enough: if the smallest is withdrawn, we need the next smallest. Count copies in a C++ `map<int, int>` or Java `TreeMap<Integer, Integer>` (price → how many times it is on the board), delete a key when its count reaches 0, and read the 1st and the last key.
- **What if we also need the median after each shop?** An ordered set cannot jump to its middle. Keep 2 heaps, a max-heap for the lower half and a min-heap for the upper half, and balance their sizes.
- **What if prices could be up to 10^18?** The flag array no longer fits, but a set still works. Use `long long` in C++, `long` in Java, and `BigInt` in JavaScript, since 10^18 is beyond 2^53.

**Revision card:** list the operations first: "add, ignoring repeats", "count, smallest, largest" and "all in order". An ordered set does all of them: C++ `set<int>` with `size()`, `*begin()` and `*rbegin()`, Java `TreeSet` with `size()`, `first()` and `last()`, then walk it. A hash set plus 2 variables also works, but only if you sort it once at the end; never print it in its own order. On a `set`, use `s.lower_bound(x)`, never `std::lower_bound`.

**Name the operations first; the right container is the one that makes them all cheap.**
