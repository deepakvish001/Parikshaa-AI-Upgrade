## Problem

**A register lists `n` children in the order they arrived, each with a name and a class from 1 to 12. Print them grouped by class, smallest class first. Inside a class, keep the order of the register.**

```
Input:
6
ravi 5
anu 3
zoya 5
kabir 3
anu 4
dev 5

Output:
anu 3
kabir 3
anu 4
ravi 5
zoya 5
dev 5
```

Class 3 comes first: anu, then kabir, as in the register. Then anu of class 4. Then class 5 in register order: ravi, zoya, dev. dev is not moved before ravi, even though "d" comes before "r".

## Understand The Problem

Let's read slowly and ask questions before we write anything.

> **Note:** This problem has only **one** key, the class. The second rule, "keep the register order", is not a key we compare. It is a property of the sort itself, called **stability**.

Break the statement into parts:

- **Group by class**, from class 1 up to class 12.
- **Inside a class, the register order.** The first child to arrive is called first.
- **Never compare the names.** A name is only carried along.

The shape of the solution:

```
list of (name, class) -> the same list, sorted by class only, ties in input order
```

### Questions about the input

- How many children? **1 to 5 × 10^4.**
- Classes? **Whole numbers from 1 to 12.** Read them as numbers: as text, "12" would come before "6".
- Can 2 children have the same name? **Yes.** They stay 2 separate lines.

### Questions about the output

- One line per child: the name, a space, the class.

## Coming Up With The Solution

Let's call some roll calls by hand.

**Example 1:** the 6 children above → `anu 3, kabir 3, anu 4, ravi 5, zoya 5, dev 5`.

**Why this example?** Class 5 has 3 children, and their register order (ravi, zoya, dev) is not their dictionary order. A program that sorts the names too would put dev first.

**Example 2:** meera 7, aditi 7, zain 7, bela 7 → the same 4 lines, unchanged.

**Why this example?** Everyone is in class 7, so nothing should move at all.

**Example 3:** om 12, sid 1, om 12, pari 1, raj 6 → `sid 1, pari 1, raj 6, om 12, om 12`.

**Why this example?** Class 12 must come after class 6, so the classes are compared as numbers. Also sid stays before pari, because sid signed first.

Observations:

- A **stable** sort keeps equal elements in the order they had before the sort.
- If we sort by class with a stable sort, the register order inside each class comes for free.

### Brute force

Insertion sort. Take each child and move them left while the child in front has a **strictly** higher class.

```
for i from 1 to n - 1:
    j = i
    while j > 0 and class(p[j - 1]) > class(p[j]):
        swap p[j - 1] and p[j]
        j = j - 1
```

Because the test is `>` and not `>=`, a child never jumps over another child of the same class. So this sort is stable and correct. But it can make about n²/2 swaps: more than 10^9 for 5 × 10^4 children.

### Optimal

Use a library sort that is **guaranteed** stable, with a comparator on the class only.

- **C++:** `stable_sort(p.begin(), p.end(), [](const pair<string, int>& x, const pair<string, int>& y) { return x.second < y.second; });`. The lambda says "x before y when x's class is smaller". For 2 children of the same class it returns `false` both ways, so they count as equal, and `stable_sort` promises to keep equal elements in their old order. It runs in O(n log n).
- **Java:** `Arrays.sort(p, (x, y) -> Integer.compare(x.cls, y.cls));` on a `Child[]`. `Arrays.sort` on an array of objects is a merge sort (TimSort), and it is stable by contract. `Collections.sort` and `List.sort` are stable too.
- **Python:** `sort(key=lambda q: q[1])`. Python's sort is always stable.

```
stable sort p by class only
print p
```

Now the tempting wrong turn. "Sorting is sorting", so a C++ programmer writes `sort` with the same lambda. On all 3 samples it prints the right answer. **But this gives the wrong answer!** `std::sort` is not stable. In the GNU library, a range of 16 items or fewer is sorted by insertion sort, which happens to keep the order, so small tests pass by luck. On a large register it uses quicksort-style partitions, which swap children of the same class past each other. On our hidden tests with 5 × 10^4 children, the order inside the classes was mixed up.

> **Note:** Passing the samples proves nothing about stability. If the order of equal elements matters, choose `stable_sort` on purpose; never hope that `sort` keeps it.

The second wrong turn is a "safe" tie-break: sort by class, then by name. It feels tidy, and it gives one fixed answer. But the question asked for the register order, not the dictionary order. On example 1 this program prints dev before ravi, and on example 3 pari before sid. A tie-break that the statement did not ask for is a change of the answer.

> **Note:** In Java, `Arrays.sort` on an `int[]` uses a quicksort that is not stable. For plain `int` values that cannot be seen, because equal ints are identical. As soon as each item carries more data, like a name, sort objects, which are sorted stably.

In C, `qsort` makes no promise about stability. The C solution adds the input position as a second key: equal classes are ordered by position, which is exactly the register order.

## Writing The Solution

Sanity checks first:

- Is the class compared as a number?
- Is the sort stable, or is the input position a tie-breaker?
- Are the names never compared?
- Is the output built in one string and printed once?

[[code-tabs]]

C++ reads pairs into a `vector<pair<string, int>>` and calls `stable_sort`. Java reads with `BufferedReader` and `StringTokenizer` into a `Child[]` and calls `Arrays.sort` with `Integer.compare`. Python sorts tuples with a key on the class. JavaScript's `sort` is stable since ES2019, and `x[1] - y[1]` is safe for classes from 1 to 12. C uses `qsort` with the position as a second key.

## Testing / Reflection

Let's run the code on the first sample. Watch class 5 come out as ravi, zoya, dev: the register order, not the dictionary order.

[[visual:stable-roll-call-dry-run]]

**Time complexity:** O(n log n) for `stable_sort` and for Java's object sort. The brute force was O(n²).

**Space complexity:** O(n). A stable sort usually needs a buffer of up to n extra items.

Interesting observations:

- **Stability is a promise, not a habit.** `stable_sort` makes it; `sort` does not, even if it seems to keep the order on small inputs.
- **A stable sort is a free tie-break by input position.** That is why the C version adds the position by hand.
- **Extra keys can be wrong.** Only add a tie-break that the statement asks for.

Common mistakes:

- Using `std::sort` and trusting the samples.
- Sorting by class and then by name.
- Reading the class as a string, so "12" comes before "6".

Related problems in this chapter: `team-stable-groups` (stable grouping with another key) and `sort-words-by-length` (where the tie-break is the dictionary order, not the input order).

Interview follow-ups:

- **Can we do it without a comparison sort?** Yes. There are only 12 classes: make 12 lists, append each child to the list of their class in register order, and print the lists one after another. This is O(n), and it is stable by design.
- **How do you sort by 2 keys with 2 stable sorts?** Sort by the second key first, then stable-sort by the main key. The second sort keeps the first sort's order inside each tie.

**Revision card:** order inside a tie must stay as in the input: C++ `stable_sort` with `x.second < y.second`; Java `Arrays.sort(Object[], Comparator)` (stable); Python `sort` (stable); C `qsort` plus the input position as a key. `std::sort` is not stable (WA on large tests); adding the name as a tie-break changes the answer (WA).

**When the input order is part of the answer, choose a stable sort on purpose.**
