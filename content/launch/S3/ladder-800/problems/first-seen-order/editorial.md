## Problem

**There are `t` mornings. On each, a register lists the member numbers of `n` milk cans in the order they arrived. Print how many different farmers came, then the farmers in the order of their first can, then the number of cans of each farmer in that same order.**

```
Input:
2
7
12 40 12 40 40 75 12
4
5 5 5 5

Output:
3
12 40 75
3 3 1
1
5
4
```

On the first morning, farmer 12 brings the 1st can, farmer 40 the 2nd, and farmer 75 first appears at the 6th can. So the order is `12 40 75`. Farmer 12 brings 3 cans, farmer 40 brings 3 and farmer 75 brings 1. On the second morning only farmer 5 comes, with 4 cans.

## Understand The Problem

The story: at the milk society in Anand, a clerk writes 1 member number per can. The secretary wants a payment sheet with each farmer once, in the order of their first can, and their number of cans. Without the story: given a list of numbers, list the distinct values in order of first appearance, and the count of each.

There are no topic tags in this chapter, so let us read the statement for clues.

**The clue in the statement.** 3 parts of the statement point to the tools, and 1 of them hides the trap.

- **"The number of cans they brought".** We need, for each farmer, how many times their number appears. That is a frequency count: a lookup from a number to a counter.
- **"`1 ≤ a_i ≤ 10^9`".** The numbers are large and scattered. An array indexed by member number would need `10^9` cells, too big. So the lookup must be a hash map (`unordered_map`, `HashMap`, `dict`, `Map`), or we sort.
- **"In the order in which their first can arrived".** This is the sentence that decides the output. It is not "sorted by member number", and it is not "any order". The order comes from the register itself: the first time a number appears decides its place.

> **Note:** When a statement fixes the output order, read it as a separate requirement. Counting correctly is half of the problem; printing in the right order is the other half, and the checker compares both exactly.

**The output format.** For each morning, 3 lines: `k`, then the `k` numbers, then the `k` counts. Numbers on a line are separated by single spaces. With `t` mornings there are exactly `3t` lines. Getting this shape right matters as much as getting the numbers right: printing "number count" pairs on separate lines, or all mornings on 1 line, is a wrong answer even if every number is correct.

The size: the sum of `n` is up to `10^5`, so O(`n`) or O(`n log n`) in total is fine, and O(`n^2`) on 1 long morning is not.

The shape of the solution:

```
read t -> for each morning: read n numbers -> count in a map, record first appearances in a list -> print k, the list, the counts
```

## Coming Up With The Solution

The task splits into 2 smaller tasks.

1. **Count** each farmer's cans.
2. **Order** the farmers by their first can.

**Counting.** Walk the register once. Keep a map `cnt` from member number to count. For each can with number `x`, add 1 to `cnt[x]`. At the end, `cnt[x]` is the number of cans of farmer `x`.

**Ordering.** The first time we meet `x`, it is not yet in `cnt`. That moment is exactly "the first can of `x`". So at that moment, append `x` to a list `order`. Every later can of `x` finds it already in the map and only increases the count. At the end, `order` holds every farmer once, in the order of their first can.

Then print `len(order)`, the list `order`, and `cnt[x]` for each `x` in `order`.

**Example 1:** `12 40 12 40 40 75 12`.

**Why this example?** It is sample 1, and the farmers' visits are mixed together. Walk it: `12` is new, `order = [12]`. `40` is new, `order = [12, 40]`. `12` again, `cnt[12] = 2`. `40` again, then again: `cnt[40] = 3`. `75` is new, `order = [12, 40, 75]`. `12` again: `cnt[12] = 3`. The output is `3`, `12 40 75`, `3 3 1`.

**Example 2:** `9 7 5 3 1`.

**Why this example?** Every number is new, and they arrive in decreasing order. The correct output is `5`, `9 7 5 3 1`, `1 1 1 1 1`. A program that prints the farmers sorted by number gives `1 3 5 7 9`: the same farmers, the same counts, and still wrong.

**Example 3:** `20 3 100 20`.

**Why this example?** Its first-can order is `20 3 100`. Sorting by value gives `3 20 100`, and sorting the numbers as text gives `100 20 3`. Neither sort matches. The order really comes only from the register.

**Example 4:** the 2 mornings `10 20 10` and `20 10 20`.

**Why this example?** The same 2 farmers come on both mornings, but in a different first order: `10 20` on the first morning and `20 10` on the second. The counts are `2 1` and `2 1`. If the map or the list is not emptied between mornings, the second morning starts with farmers already "seen", and both the order and the counts come out wrong.

**A tempting wrong turn: count with a sorted map and print the map.** In C++ it feels natural to write `map<int, int> cnt;`, count, and then print with `for (auto &[x, c] : cnt)`. In Java the same with a `TreeMap`. Both samples pass. **But this gives the wrong answer!** A `std::map` and a `TreeMap` keep their keys sorted, so they print the farmers by member number. In both samples the farmers happen to arrive in increasing order (`12 40 75`, `5`, `3 8 100`), so sorted order and first-can order are the same there. On `9 7 5 3 1` the sorted map prints `1 3 5 7 9`. The checker compares exactly and rejects it.

**A second wrong turn: print a hash map.** "I will use `HashMap` / `unordered_map` instead, they are faster." That fixes nothing. A hash map has no order you can rely on: its keys come out in the order of its internal buckets, which depends on the hash codes and the table size. In Java, small `Integer` keys often come out roughly sorted, because an `Integer`'s hash code is its own value; larger ones look random. On sample 1, Java's `HashMap` prints `40 75 12`. Python's `dict` and JavaScript's `Map` are the exceptions: they promise to keep insertion order, which is exactly first-appearance order. Python's `set` makes no such promise.

> **Note:** For each language, know which containers keep insertion order. Python `dict` (since 3.7) and JavaScript `Map`: yes. Java `LinkedHashMap`: yes; `HashMap`: no; `TreeMap`: sorted. C++ `map`: sorted; `unordered_map`: no order. When in doubt, keep your own list.

**Correctness.** Each can is visited once. Its farmer's count goes up by 1, so every count is right. A farmer joins `order` exactly once, on the visit where they are not yet in the map, which is their first can. Farmers are appended in the order those first cans occur. So `order` is exactly the farmers in first-can order.

### Brute force

Without any map: for each position `i`, the farmer `a_i` is new if the number does not appear among `a_1 ... a_{i-1}`. Collect the new ones in order. Then, for each of them, count their cans by scanning the whole register.

```
order = []
for i = 1 .. n:
    if a_i is not among a_1 .. a_{i-1}: append a_i to order
for x in order:
    count = number of positions j with a_j == x
print len(order), order, counts
```

Both parts are O(`n^2`) in the worst case: about `10^10` comparisons for `10^5` different farmers. It is clearly correct and good for checking small mornings.

A common half-fix keeps the map for "seen" but counts with `a.count(x)` in Python, or a loop over the whole array per farmer. The order is right, but the count is still a full scan per farmer: O(`n · k`), where `k` is the number of farmers. With `n = k = 9 · 10^4` that is about `8 · 10^9` comparisons. Python's `list.count` runs in C, but even so it took longer than 9 seconds on our machine against a limit of 3.

### Optimal

1 pass with a hash map and a list:

```
cnt = empty hash map, order = empty list
for x in register:
    if x in cnt: cnt[x] = cnt[x] + 1
    else: cnt[x] = 1, append x to order
print len(order)
print order, separated by spaces
print cnt[x] for x in order, separated by spaces
```

Each can costs O(1) expected time in the hash map, so a morning costs O(`n`), and all mornings O(sum of `n`).

**Another way, without a hash map: sort, then restore the order.** Write each can as a pair (number, position) and sort the pairs. Equal numbers now sit together, and inside a block the first pair has the smallest position, which is that farmer's first can. For sample 2, `3 8 3 100 8 3` becomes `(3,1) (3,3) (3,6) (8,2) (8,5) (100,4)`. The blocks give farmer 3 with first can 1 and 3 cans, farmer 8 with first can 2 and 2 cans, and farmer 100 with first can 4 and 1 can. Sorting these 3 blocks by first can gives `3 8 100` and `3 2 1`. This is O(`n log n`), needs no hashing at all, and is how our C reference works. The second sort is the important step: without it you are back to sorted order.

**Printing the 3 lines.** Join the numbers with single spaces and end each line with a newline. A trailing space at the end of a line is usually forgiven by checkers, but a missing line is not: a morning with 1 farmer still prints 3 lines, for example `1`, `5`, `4`. Build all lines in 1 buffer and write it once; with up to `10^4` mornings, printing number by number with `endl` or `System.out.println` is slow for no reason.

**C++.** `unordered_map<int, int> cnt;` plus `vector<int> order;`. Call `cnt.reserve(2 * n)` to avoid rehashing. Create both inside the loop over mornings, so they start empty each time. Print by walking `order`. Build the 3 lines in 1 `string` and print once.

**Java.** `HashMap<Integer, Integer>` plus `ArrayList<Integer>`, or a `LinkedHashMap<Integer, Integer>`, whose `keySet()` is in insertion order. Read with a fast reader (`DataInputStream` or `StreamTokenizer`), never `Scanner`, and build the output in 1 `StringBuilder`.

**Python.** A plain `dict` already keeps insertion order, so `cnt` alone is enough: `list(cnt)` is the first-can order. Our reference still keeps an explicit `order` list, because it makes the idea visible and works the same way in every language.

**JavaScript.** A `Map` keeps insertion order: `[...cnt.keys()]` and `[...cnt.values()]` are the 2 output lines. Do not use a plain object `{}` with number keys: an object lists integer-like keys in increasing numeric order, which is the sorted-map trap again.

**C.** There is no hash map in the standard library. Sort pairs (number, position), count each block of equal numbers and remember the smallest position in the block, then sort the blocks by that position. That is O(`n log n`), and it also shows that the first position is all you need to recover the order.

## Writing The Solution

Before typing, check:

- Are the map and the list created fresh for every morning?
- Is a farmer appended to the list only on their first can?
- Is the output printed by walking the list, not the map?
- Are there exactly 3 lines per morning, with single spaces between numbers?
- Is the count line in the same order as the farmer line?

[[code-tabs]]

All 5 versions walk the register once. A farmer seen for the first time gets count 1 and is appended to the order (JavaScript's `Map` does both at once); a farmer seen again only gets their count raised. Each morning prints `k`, the farmers in order, and their counts in the same order, and the output is printed once.

## Testing / Reflection

Let's watch the Python version on a small register.

[[visual:order-dry-run]]

The register is `9 4 9 2 4 9`. Farmer 9 is new: `order = [9]`. Farmer 4 is new: `[9, 4]`. 9 comes again: count 2. Farmer 2 is new: `[9, 4, 2]`. Then 4 and 9 come again. The output is `3`, `9 4 2`, `3 2 1`. A sorted map would print `2 4 9` with counts `1 2 3`: the right numbers in the wrong order.

The edge cases by hand:

- `n = 1`: `1`, the number, `1`.
- All cans from 1 farmer: `1`, the number, `n`.
- All farmers different: `n`, the register itself, and `n` ones.
- Farmers arriving in decreasing order: the sorted-map version prints the list reversed.
- 2 mornings with the same farmers in different orders: checks the reset between mornings.

Then a stress test against the brute force:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The small tests use member numbers 1 to 6, so repeats are common and the first-can order is usually not sorted. Our reference matched the brute force on every seed. The sorted-map version passed both samples and failed 28 of our 33 tests.

**Time complexity:** O(`n`) expected per morning with a hash map, O(sum of `n`) in total. The C version, which sorts, is O(`n log n`).

**Space complexity:** O(`n`) for the map and the list.

Interesting observations:

- **2 jobs, 2 structures.** A map answers "how many?", a list answers "in what order?". Trying to make 1 container do both is where the trap lives.
- **Insertion order is a property of the container, not of the data.** The same counting code gives different output orders with `map`, `unordered_map`, `HashMap`, `LinkedHashMap`, `dict` and `Map`.
- **Samples can be sorted by accident.** When the expected output looks sorted, ask whether the statement asked for sorted order or whether the sample just happens to be that way.

Common mistakes:

- Printing by walking a sorted map (`std::map`, `TreeMap`) or a hash map.
- Using a plain JavaScript object, which lists integer keys in numeric order.
- Counting with a full scan per farmer, O(`n · k`).
- Not resetting the map and the list between mornings.
- Printing the wrong shape: pairs on separate lines, no `k` line, or a count line in a different order from the farmer line.

**The trap this problem trains: the output order.** The statement asks for farmers in the order of their first can. A sorted container prints them by number, and a hash map prints them in bucket order. Both versions count perfectly, and the sorted 1 even passes both samples, because there the farmers happen to arrive in increasing order. They fail as soon as a smaller number arrives after a larger 1. Before every submit, find the sentence in the statement that fixes the order of the output, and check that your printing loop walks a structure with exactly that order. Then test with an input where the required order is not sorted, like `9 7 5 3 1`.

Related problems: `exam-rank-list` in this chapter, where the order of the output is again set by a rule you must follow exactly, and `most-common-colour` from the archetypes chapter, which counts values the same way but needs no order.

Interview follow-ups:

- **What if the secretary wants the farmers in order of their last can instead?** Walk the register from the end, collect first appearances there, and reverse that list at the end.
- **What if she wants the farmers sorted by number of cans, ties broken by first can?** Count and record the first position as before, then sort `order` by (count descending, first position ascending). A stable sort by count alone also works, because `order` is already in first-can order.
- **What if the register is too long to keep in memory and arrives as a stream?** The algorithm already reads each can once and keeps only the map and the list, so it works on a stream unchanged.
- **What if you must print only the farmers who came exactly once, in first-can order?** Use the same pass, then walk `order` and print only those `x` with `cnt[x] = 1`.

**Revision card:** a hash map for the counts, a list for the order; append a farmer on their first can, print by walking the list. Sorted maps print by number and hash maps print in bucket order; Python `dict`, JavaScript `Map` and Java `LinkedHashMap` keep insertion order. 3 lines per morning, reset per morning, and never a full scan per farmer.

**Before printing a map, ask which order the statement wants and which order your container gives: if they differ, keep your own list.**
