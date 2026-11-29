## Problem

**Each report gives a spot `(x, y)`. Count the pairs of reports i < j that give exactly the same spot, with both `x` and `y` equal.**

```
Input:
6
1 2
3 4
1 2
1 5
1 2
3 4

Output:
4
```

The spot (1, 2) is reported 3 times: reports 1, 3 and 5. They make 3 pairs: (1, 3), (1, 5) and (3, 5). The spot (3, 4) is reported 2 times, reports 2 and 6, which is 1 pair. The spot (1, 5) is reported once. In all, 3 + 1 = 4 pairs.

## Understand The Problem

Let's not jump to code. Counting pairs sounds simple, but "the same spot" hides a real question about what "equal" means. Let's read slowly and ask questions first.

> **Note:** In an interview, when a problem asks about "equal" objects, ask what equal means: all fields, some fields, or the same object? Here it is all fields: both `x` and `y`.

Break the statement into parts:

- **A report is a point with 2 numbers.** `x` and `y` belong together. A point is not 2 separate numbers.
- **Same spot means both equal.** (1, 2) and (1, 5) share `x` but are different spots. (2, 5) and (5, 2) use the same numbers but are different spots too.
- **We count pairs i < j.** Each pair of reports is counted once, not twice, and a report never pairs with itself.
- **Coordinates can be negative.** They go from −10^9 to 10^9.

The shape of the solution, before we know it:

```
read n points -> find the groups of equal points -> count the pairs inside each group
```

### Questions about the input

- How many reports? **From 1 to 2 · 10^5.**
- How big are the coordinates? **From −10^9 to 10^9.** Each fits in an `int`.
- Can all reports be the same spot? **Yes.** That is the case with the most pairs.
- Can no 2 reports be the same spot? **Yes.** Then the answer is 0.
- Does the order of the reports matter? **No.** Only how many times each spot appears matters. That is why we are free to reorder them, for example by sorting.

### Questions about the output

- How big can the answer get? Let's work it out. The most pairs happen when all reports are 1 spot. Then every pair of reports counts. With n = 2 · 10^5 that is n · (n − 1) / 2 = 2 · 10^5 · 199999 / 2 = 19999900000 pairs. That is about 2 · 10^10.
- Does that fit in an `int`? **No.** An `int` stops at 2147483647, about 2.1 · 10^9. The answer is about 10 times bigger. We need `long long` in C++ and `long` in Java.

Now we know the task and its size. Let's find the solution.

## Coming Up With The Solution

Let's count a few by hand.

**Example 1:** `(1, 2), (3, 4), (1, 2), (1, 5), (1, 2), (3, 4)` → 4.

**Why this example?** It has a group of 3, a group of 2 and a single report. It also has (1, 5), which shares its `x` with (1, 2). A solution that looks only at `x` counts too many pairs here.

**Example 2:** `(7, 7), (7, 7), (7, 7)` → 3.

**Why this example?** It is 1 group, so the whole answer comes from 1 formula. It shows how pairs grow inside a group.

**Example 3:** `(2, 5), (5, 2), (2, 5), (5, 2)` → 2.

**Why this example?** (2, 5) and (5, 2) are made of the same 2 numbers. They are still different spots. A solution that mixes up x and y, or sorts the 2 numbers of a point, fails here.

**How many pairs does a group make?** Say a spot is reported f times. Let's count:

- f = 1: no pairs.
- f = 2: 1 pair.
- f = 3: (1, 2), (1, 3), (2, 3), so 3 pairs.
- f = 4: 3 pairs among the first 3, plus the 4th pairs with each of them: 3 + 3 = 6.

Each new copy pairs with all copies before it. So a group of f makes 0 + 1 + 2 + … + (f − 1) pairs. That sum is f · (f − 1) / 2. Here is another way to see it. Each of the f copies can choose 1 of the other f − 1 copies as its partner: f · (f − 1) choices. But that counts every pair twice, once from each side. So there are f · (f − 1) / 2 pairs. Check: f = 4 gives 4 · 3 / 2 = 6. Correct.

Observations:

- Pairs from different spots never count. So the answer is the sum, over all spots, of f · (f − 1) / 2, where f is how often that spot appears.
- In Example 1: (1, 2) has f = 3, which gives 3. (3, 4) has f = 2, which gives 1. (1, 5) has f = 1, which gives 0. Total 4.
- So the real job is to find how often each spot appears.

### Brute force

The plain way checks every pair directly:

```
pairs = 0
for i from 0 to n - 1:
    for j from i + 1 to n - 1:
        if x[i] == x[j] and y[i] == y[j]:
            pairs = pairs + 1
```

This is clearly correct: it looks at every pair i < j exactly once. But there are n · (n − 1) / 2 pairs. For n = 2 · 10^5 that is about 2 · 10^10 checks. Even C++ does only about 10^9 simple steps per second, so this takes tens of seconds. In Python it takes hours.

> **Note:** "Look at every pair" is O(n^2). When n is 10^5 or more, a pair-counting problem almost always wants you to group the items first and use a formula per group.

The brute force is still our checker for small tests.

### Optimal

How do we find the groups quickly? **Sort the points.** If we sort by `x`, and by `y` when `x` is equal, then equal points end up next to each other. Each group becomes a run of neighbours in the sorted array.

Why is that true? Say 2 equal points a and c end up with some point b between them. Sorted order means a ≤ b ≤ c. But a = c, so b is squeezed between 2 equal values: b must be equal to them as well. So nothing different can sit between 2 equal points. Every group is one unbroken run.

**The type.** A point is 2 `int` fields. In C++ it is a struct that knows how to sort and how to test equality:

```cpp
struct Point {
    int x, y;
    bool operator<(const Point& o) const {
        if (x != o.x) return x < o.x;
        return y < o.y;
    }
    bool operator==(const Point& o) const { return x == o.x && y == o.y; }
};
```

In C++, a struct has no `==` until you write one. Comparing 2 `Point` values with `==` does not even compile without it. That is good: the language makes you say what "equal" means.

In Java it is a record:

```java
record Point(int x, int y) implements Comparable<Point> {
    public int compareTo(Point o) {
        if (x != o.x) return Integer.compare(x, o.x);
        return Integer.compare(y, o.y);
    }
}
```

A record writes `equals` and `hashCode` for us, from all its fields. So `p.equals(q)` is true exactly when both `x` and both `y` are equal. That is the meaning we want.

**Counting the runs.** After sorting, walk the array and measure each run. The reference keeps `start`, the first index of the current run. When the point at `i` differs from the point at `start`, or `i` has reached the end, the run is `[start, i)`, its length is f = i − start, and it adds f · (f − 1) / 2:

```
sort pts by (x, y)
pairs = 0, start = 0
for i from 1 to n:
    if i == n or pts[i] != pts[start]:
        f = i - start
        pairs += f * (f - 1) / 2
        start = i
```

Let's run it on Example 1. Sorted: (1, 2), (1, 2), (1, 2), (1, 5), (3, 4), (3, 4). The first run is 3 copies of (1, 2): it adds 3. Then 1 copy of (1, 5): it adds 0. Then 2 copies of (3, 4): it adds 1. Total 4. Correct.

And Example 3. Sorted: (2, 5), (2, 5), (5, 2), (5, 2). There are 2 runs of 2, and each adds 1, so the total is 2. The numbers 2 and 5 appear in both runs, but in different fields, so the runs stay apart. Correct again.

Some people count a little differently: walk the sorted array and keep `same`, the number of earlier copies of the current point. Each new copy adds `same` pairs, and a new spot resets it to 0. Per run that adds 0 + 1 + … + (f − 1), the same f · (f − 1) / 2. It is also correct, and its counter must be 64-bit for the same reason.

Now the tempting wrong turn. Grouping by `x` alone looks almost the same, and after the sort it is 1 condition shorter: `if pts[i].x != pts[start].x`. **But this gives the wrong answer!** In Example 1, the 4 points with x = 1 are (1, 2) three times and (1, 5) once. Grouped by `x` they form 1 run of 4, which adds 4 · 3 / 2 = 6 instead of 3. With the 1 pair from (3, 4), the code prints 7. The sort was right; the test for "same spot" was wrong. Both fields must match.

**The Java trap: `==` is not `equals`.** This is the most important point of the problem for Java. Look at this line:

```java
if (pts[i] == pts[start]) ...    // wrong
```

On objects, `==` does not compare the fields. It asks: "are these 2 names the **same object** in memory?". Every report was built with its own `new Point(...)`, so 2 different reports are always 2 different objects, even when their fields are equal. The test is always false, no run ever grows past 1, and the program prints 0 for every input. It compiles, it runs, and it is always wrong when any spot repeats.

The right test is `pts[i].equals(pts[start])`. With a record, `equals` compares the fields. With a plain class, careful: if you do not override `equals`, the one inherited from `Object` is the same as `==`. So a plain class needs its own `equals`, and with it its own `hashCode`, overridden together. That is why a record is the easy choice here.

The same trap hides in Java's wrapper types. `Integer a = 1000, b = 1000;` gives `a == b` as false, while `a.equals(b)` is true. For small values like 100, `a == b` happens to be true, because Java reuses small `Integer` objects. Code that works on small tests and fails on big ones is the worst kind of bug. Use `equals` for contents, always.

> **Note:** In Java, `==` on objects means "same object". `equals` means "same contents", but only if the class defines it. Records and `String` define it; your own plain class does not until you write it.

In other languages the defaults differ. In C++, `==` on 2 struct values compares whatever your `operator==` says, and `&a == &b` asks about the same object. In Python, `==` on tuples compares contents, and `is` asks about the same object. In JavaScript, `a === b` on 2 arrays asks about the same array, so the reference compares `a[0]` and `a[1]` instead.

**The second trap: the size of the count.** The answer can be 19999900000. In an `int` it wraps around and prints −1474936480 instead. There is a quieter version of the same bug. Even if `pairs` is a `long long`, the product `f * (f - 1)` is computed in `int` when `f` is an `int`. For f = 2 · 10^5 the product is about 4 · 10^10, which overflows before it is ever added. The references make `f` a 64-bit number too.

**Value or reference?** In C++, `vector<Point>` stores 8 bytes per point, all in 1 block, and `sort` moves the values. In Java, `Point[]` holds references to 2 · 10^5 separate objects. Sorting moves the references, and `equals` follows them to read the fields. Both are fast enough here.

**Python.** The reference stores each report as a tuple `(x, y)`. Tuples sort by the first field, then by the second, and `==` on 2 tuples compares both fields. So a tuple already is the `Point` type we need, with the right order and the right equality built in. Python's `is` would ask "same object?", like Java's `==`; we never use it for values. Python integers never overflow, so the count needs no special type.

**Another way: count with a map.** You can also count each spot in a hash map from point to count, and then add f · (f − 1) / 2 for each count. That is O(n) on average. It needs `equals` and `hashCode` to agree, which a record gives you; the hashing chapter of S3 covers the full contract. Sorting needs only a compare rule, and it is the idea this chapter practises.

## Writing The Solution

Sanity checks before the code:

- Does the sort compare **x, then y**?
- Does "same spot" test **both fields**?
- In Java, is it **`equals`**, not `==`?
- Are `pairs` **and `f`** 64-bit?
- Is the last run counted? The loop runs to i = n so that the final run is closed too.
- Is the input read fast? There can be 2 · 10^5 lines.

[[code-tabs]]

The C++ and Java code is the same line by line: read the points, sort, walk the runs. The only differences are `operator==` against `equals`, and `long long` against `long`. C uses its `qsort` compare function to test equality too: a result of 0 means equal. In JavaScript the count stays below 2^53, so a plain `Number` is exact.

> **Note:** Close the last group. Run-counting loops often forget the group that is still open when the array ends. Letting the loop go one step past the end, as here, or adding the last group after the loop, fixes it.

## Testing / Reflection

Let's run the code on 7 reports: (2, 3), (−1, 4), (2, 3), (2, −3), (−1, 4), (2, 3) and (5, 5). We watch the sort, then each run with its length and the running total.

[[visual:pairs-dry-run]]

After the sort the order is (−1, 4), (−1, 4), (2, −3), (2, 3), (2, 3), (2, 3), (5, 5). Note that (2, −3) comes before (2, 3): equal `x`, smaller `y`. The runs have lengths 2, 1, 3 and 1, and they add 1, 0, 3 and 0. The answer is 4.

**Time complexity:** O(n log n) for the sort, about 3.5 · 10^6 comparisons for n = 2 · 10^5, plus O(n) for the walk.

**Space complexity:** O(n) for the points.

Interesting observations:

- **Sorting turns "find equal items" into "look at your neighbour".** That trick works for any type with a compare rule.
- **A group of f gives f · (f − 1) / 2 pairs.** The same formula counts handshakes, matches in a league, and pairs of equal numbers.
- **"Equal" is a decision.** We decided it means both fields. The language does not know that until we write it down, in `operator==` or `equals`.

How we tested it:

- The brute force, checking every pair, verified every small test.
- Tests with equal `x` and different `y` catch grouping by `x`. Swapped coordinates check that (2, 5) is not (5, 2).
- A test with 2 · 10^5 copies of 1 spot gives 19999900000 and catches an `int` counter, and also the O(n^2) loop.
- Every test with a repeated spot catches `==` in Java, which always prints 0.

Common mistakes:

- Comparing Java objects with `==`.
- Testing only `x` for "same spot".
- Counting in `int`, or computing `f * (f - 1)` in `int`.
- Forgetting the last run.
- Counting each pair twice, f · (f − 1) without the / 2.

Related problems in this chapter: `edge-list-sort` (a compare rule with several levels) and `node-chain-follow` (a small type stored in an array and found by its index).

Interview follow-ups:

- **What if a pair counts when x is equal OR y is equal?** Count pairs with equal `x` (group by `x`), plus pairs with equal `y` (group by `y`). Pairs with both equal were counted twice, so subtract the answer of this problem once. That is inclusion and exclusion.
- **How many different spots were reported?** That is the number of runs after the sort.
- **Which spot was reported most often?** Keep the longest run while walking.
- **What if points have 3 coordinates?** Add `z` as a third level in `operator<` and a third field in `==`. With a Java record, add the field: `equals` updates itself.

**Revision card:** sort Points by (x, y); equal points form runs; add f · (f − 1) / 2 per run in 64-bit; "same" means both fields; in Java use `equals`, never `==`, on objects.

**Decide what "equal" means, write it into your type, and let the sort put equal things side by side. Then counting pairs is just measuring runs.**
