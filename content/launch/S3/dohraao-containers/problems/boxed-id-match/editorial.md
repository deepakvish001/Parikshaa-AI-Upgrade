## Problem

**There are 2 lists of `n` ids each, list A and list B, and inside 1 list no id repeats. Print 2 numbers: how many positions `i` have `A[i] = B[i]`, and how many ids of A appear anywhere in B.**

```
Input:
5
4021 77 5310 902 66
902 77 5310 15 4021

Output:
2 4
```

Positions 2 and 3 hold the same id in both lists, 77 and 5310, so the first number is 2. Of the ids in A, 4021, 77, 5310 and 902 are somewhere in B, and 66 is not, so the second number is 4.

## Understand The Problem

This is a revision problem, so the statement does not name a container. It looks very easy, and that is the danger: there are 2 small questions, and each one has its own trap.

> **Note:** Read the 2 questions as 2 separate jobs. The first job compares **2 values at the same position**. The second job asks **"is this value in that list?"** for many values. They need different tools, and a single loop that tries to do both in the same way gets one of them wrong.

Break the statement into parts:

- **The first number** counts positions `i` from 1 to `n` where the 2 lists hold the same id. Only the same position counts.
- **The second number** counts ids of A that appear in B at any position, the same one or another.
- **Ids do not repeat inside a list.** So each id of A is found in B at most once, and the second number is at most `n`.

The shape of the solution:

```
same  = number of i with A[i] == B[i]
found = number of i with A[i] somewhere in B
print same, found
```

### Questions about the input

- How long are the lists? **1 to 7 · 10^4 ids each.**
- How big are the ids? **1 to 10^9.** They fit in a 32-bit `int`, and we never add them, so overflow is not a worry here.
- Can 2 different positions of 1 list hold the same id? **No.** That keeps the second count simple.

### Questions about the output

- 1 line with 2 integers, separated by 1 space. Both can be 0, and both are at most `n`.

## Coming Up With The Solution

Let's work some examples by hand.

**Example 1:** the sample above → `2 4`.

**Why this example?** The ids at equal positions are 77 and 5310. One is small and one is large. As we will see, a Java program that compares `Integer` objects with `==` counts 77 but misses 5310, and prints `1 4`.

**Example 2:** A = `7`, B = `7` → `1 1`.

**Why this example?** The smallest case: 1 id, the same in both lists, so both counts are 1.

**Example 3:** A = `1 2 3`, B = `4 5 6` → `0 0`.

**Why this example?** No id is shared at all, so both counts are 0. It checks that a program does not count anything by accident.

What did our hands do? For the first number we put the 2 lists one above the other and went down the columns. For the second number we took each id of A and looked through B for it. With 5 ids, our eyes found it fast. With 7 · 10^4 ids, "looking through B" is the expensive part.

Observations:

- The first number needs nothing but 1 pass over the 2 lists at the same index.
- The second number asks the same question `n` times: "is `A[i]` in B?" This is a membership test, and the module gave us a container for exactly that.
- The second number does not care about positions at all. So for it, we may reorder B or copy it into another container. For the first number, we must not move anything.

### Which tool and why

The first number needs only the 2 lists. The second number needs fast membership in B. Let's compare 3 candidates, by the cost of building them from B and the cost of 1 question.

| Tool for B | build | 1 question "is x in B?" | total for n questions |
|---|---|---|---|
| the plain list, searched from the start | nothing | O(n) | O(n^2) |
| a sorted copy and binary search | O(n log n) | O(log n) | O(n log n) |
| a hash set (`unordered_set` / `HashSet`) | O(n) on average | O(1) on average | O(n) on average |

Let's put rough numbers on the 3 rows for 7 · 10^4 ids. The plain list needs up to 4.9 · 10^9 comparisons. The sorted copy needs about 7 · 10^4 · 17 comparisons for sorting and the same again for the questions, about 2.4 · 10^6 in all. The hash set needs about 1.4 · 10^5 hash operations. The last 2 rows are both far inside the limit; the first row is not.

The plain list is too slow for 7 · 10^4 ids, as we will measure. The sorted copy is fine, and it is what the C reference uses, because C has no hash set. The hash set is the simplest: put every id of B in it once, and each question is 1 lookup. Notice the word **copy**: we sort or hash a copy, and keep the 2 original lists in their order for the first number.

### Brute force

The direct program answers both questions with loops and no container.

```
same = 0, found = 0
for i in 0 .. n-1:
    if A[i] == B[i]: same += 1
    for j in 0 .. n-1:
        if A[i] == B[j]: found += 1; break
```

This is clearly correct. The first `if` checks the position, and the inner loop checks every place in B, stopping when it finds the id. But it is O(n^2). The worst case is when no id of A is in B: then the inner loop never stops early. With 7 · 10^4 ids that is 4.9 · 10^9 comparisons. Our C++ version of it ran for about 1.7 seconds on such a test, over the 1 second limit. It is still a good checker for small tests.

### Optimal

Build a hash set `inb` from B, then make 1 pass:

```
inb = set of all ids in B
for i in 0 .. n-1:
    if A[i] == B[i]: same += 1
    if A[i] in inb:  found += 1
```

Why is this correct? The first `if` is the definition of the first number. For the second, `A[i] in inb` is true exactly when `A[i]` is one of the ids of B, because `inb` holds every id of B and nothing else. Ids of A do not repeat, so each counted id is counted once. The set costs O(n) to build and each question is O(1) on average, so the total is O(n).

Could 1 set answer both questions? Let's try. If we put the pairs (position, id) of B in a set, then "is (i, A[i]) in it?" answers the first question. But that is just a slow way to write `A[i] == B[i]`, which already costs O(1) with the 2 arrays. The point is to use each tool for the job it is good at: the arrays for positions, and the set for membership.

Now the tempting wrong turn, in Java. A student reads both lists into `List<Integer>`, because that is how they store numbers in collections, and writes the first count like this:

```java
if (a.get(i) == b.get(i)) same++;
```

Let's run it on Example 1. At position 2 both lists hold 77, and the test says "equal". At position 3 both hold 5310, and the test says "not equal". So the program prints `1 4`. **But this gives the wrong answer!** The right first number is 2. The ids are equal, but the program did not see it.

Why? `a.get(i)` returns an `Integer`, which is an object, not a plain number. For 2 objects, `==` asks "are these the **same object** in memory?", not "do they hold the same value?". When Java turns an `int` into an `Integer` (this is called boxing), it uses `Integer.valueOf`. That method keeps 1 shared object for each value from -128 to 127, and makes a **new** object for every other value. So the 2 copies of 77 are the same shared object, and `==` happens to say yes. The 2 copies of 5310 are 2 different objects, and `==` says no.

You can see it in 4 lines:

```java
Integer x = 127, y = 127;
System.out.println(x == y);        // true: 1 shared cached object
Integer p = 128, q = 128;
System.out.println(p == q);        // false: 2 different objects
System.out.println(p.equals(q));   // true: same value
```

This is why the bug is so hard to find by hand. A student tries the program on small numbers like 5, 7 and 12, everything matches, and the program is sent. The real ids in this problem go up to 10^9, so almost every equal pair is outside the cache. On a test where all `n` seats keep their id, the program can print a first number close to 0 instead of `n`.

> **Note:** In Java, never compare 2 `Integer` (or `Long`) objects with `==`. Use `a.get(i).equals(b.get(i))`, or unbox first: `a.get(i).intValue() == b.get(i).intValue()`, or store the ids in an `int[]` from the start. The bug hides on small test numbers, because -128 to 127 are cached, and shows up only on real data.

What about the second count in that program? It uses `HashSet<Integer>.contains`, and a `HashSet` compares with `hashCode` and `equals` inside. So the set part is right. The trap is only in the hand-written `==`. In C++ there is no such trap: `vector<int>` holds plain numbers, and `==` on 2 `int` values always compares values.

Here is the second wrong turn, and it hits C++ programmers who know the sorted-list trick. They sort A and B, then walk both with 2 pointers to count common ids. That part is correct and O(n log n). Then, in the same program, they count `A[i] == B[i]` on the **sorted** arrays. On Example 1, sorted A is 66 77 902 4021 5310 and sorted B is 15 77 902 4021 5310, so 4 positions match and the program prints `4 4`. Sorting moved the ids, so a position no longer means a seat.

> **Note:** `sort` changes the container it is given. If a question still needs the original order, either answer it before sorting, or sort a copy. This is true for `std::sort`, `Arrays.sort` and Python's `list.sort()`. Python's `sorted(x)` returns a new list and leaves `x` alone.

Now the 2 main languages in detail.

**C++: `vector<int>` and `unordered_set<int>`.** Read both lists into vectors. Build the set with `inb.reserve(2 * n + 1)` first, so it does not rehash while it grows. Then `a[i] == b[i]` for the first count and `inb.count(a[i])` for the second. A `set<int>` also works, with O(log n) per question. Reading 1.4 · 10^5 numbers with `cin` is fast after `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`.

**Java: `int[]` and `HashSet<Integer>`.** Read both lists into `int[]` arrays, so `a[i] == b[i]` compares values. Put every `b[i]` in a `HashSet<Integer>`; autoboxing happens inside `add` and `contains`, and the set uses `equals`, which is safe. For input, a small hand-written reader over `DataInputStream` reads numbers much faster than `Scanner`.

**Python: `set`.** `set(b)` builds the set, and `x in inb` is the question. Python's `==` on 2 `int` values compares values. But Python has its own version of the Java trap: `is` compares objects, and CPython shares objects only for small numbers, so `a[i] is b[i]` fails on large ids. Use `==`.

**JavaScript: `Set`.** Numbers compare by value with `===`, and `new Set(b)` with `has` answers membership. Ids up to 10^9 are exact in a JavaScript number.

**C: a sorted copy.** C has no hash set, so the reference copies B, sorts the copy with `qsort`, and calls `bsearch` for each `A[i]`. The positions are compared on the original arrays.

## Writing The Solution

Sanity checks first:

- Are the ids compared as plain numbers (C++ `int`, Java `int[]`), or with `equals` if they are objects?
- Is the first count taken on the lists in their original order?
- Does the membership test use a set (or a sorted copy), not a walk over B?
- Do both counts start at 0, and is the output 1 line with 2 numbers?

[[code-tabs]]

The 2 counts are stored in `long long` in C++ and `long` in Java. They are at most 7 · 10^4, so `int` would also be fine; the wider type just costs nothing and removes 1 thing to worry about. Java prints with 1 `System.out.print` of a short string, so there is no need for a `StringBuilder` here.

The C++ and Java programs read the 2 lists into arrays of plain `int`, build a hash set from B, and then make 1 loop that updates both counts. The Python version does the same with a `set`, and adds the answer line to the list `out`, which is printed at the end.

## Testing / Reflection

Let's run the code on Example 1 and watch both counts.

[[visual:boxed-id-match-dry-run]]

First the set is built from B: {902, 77, 5310, 15, 4021}. At position 1, 4021 and 902 differ, but 4021 is in the set, so `found` becomes 1. At position 2, both lists hold 77: `same` becomes 1, and 77 is in the set, so `found` becomes 2. At position 3, both hold 5310: `same` becomes 2 and `found` becomes 3. At position 4, 902 and 15 differ, and 902 is in the set: `found` becomes 4. At position 5, 66 is not in the set, so nothing changes. The output is `2 4`.

**Time complexity:** O(n) on average: building the set is O(n), and the loop does 1 comparison and 1 lookup per position. With a sorted copy instead it is O(n log n). The brute force was O(n^2).

**Space complexity:** O(n) for the lists and the set.

Interesting observations:

- **"Same position" and "anywhere" are different questions.** The first one needs the order; the second one does not, so it may use a set or a sorted copy.
- **`==` means different things for values and for objects.** In C++ and for Java `int`, it compares values. For Java `Integer`, `Long` and `String`, it compares references.
- **The Integer cache hides the bug.** Tests with ids up to 127 pass, so always test with large values too.
- **A set throws away order on purpose.** That is exactly what makes it fast for "is it there?", and exactly why it cannot answer "is it at the same place?".

How we tested it:

- The brute force, with its plain nested loops, checked every small test.
- Tests with ids from 100 to 160, right around the cache limit, catch `==` on `Integer` with a few equal positions above 127.
- Tests where B is A shuffled have all ids found but few equal positions, and they catch the program that counts positions after sorting.
- 2 tests with about 7 · 10^4 ids and no shared id at all make the inner loop of the brute force run in full, which catches the nested loops.
- A test where B is exactly A checks that both counts can reach `n`.

Common mistakes:

- Comparing 2 `Integer` objects with `==` in Java.
- Searching B with a loop (or `list.contains`, `std::find`, Python's `x in list`) for every id of A.
- Sorting the lists in place and then comparing positions.
- Using `is` instead of `==` in Python.

Related problems in this chapter: `token-lookup-trap` (another Java boxing trap: unboxing a `null` from `get`) and `merged-distinct-list` (another job where a set or a sorted copy decides the answer).

Interview follow-ups:

- **What if ids can repeat inside a list, and we count how many times each id of A can be matched in B?** Use a count map of B instead of a set, and for each `A[i]` take 1 from its count if it is above 0.
- **Does the same trap exist for other types?** Yes. `Long` has the same cache from -128 to 127. `String` objects compared with `==` are equal only if they are the same object, so 2 equal names read from the input usually compare as different. Always use `equals` for objects in Java.
- **What if memory is tight and the lists are already sorted?** Then 2 pointers count the common ids in O(n) with no extra memory, but the first count must then come from the original order, so it must be done while reading.

**Revision card:** "same position" is 1 pass with `a[i] == b[i]`; "anywhere in B" is a hash set of B (`unordered_set<int>`, `HashSet<Integer>`) or a sorted copy with binary search. In Java store the ids in `int[]` or compare `Integer` with `equals`: `==` on `Integer` is WA once ids pass 127. Nested loops are TLE, and counting positions after an in-place sort is WA.

**Compare values, not boxes, and keep the original order for any question about positions.**
